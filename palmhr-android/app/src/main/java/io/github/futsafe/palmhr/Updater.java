package io.github.futsafe.palmhr;

import android.content.Context;
import android.content.SharedPreferences;
import android.os.SystemClock;
import android.util.Log;

import org.json.JSONException;
import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

/**
 * L'interfaccia è inclusa nell'APK; se su GitHub Pages c'è una versione più nuova viene scaricata, controllata con la sua impronta SHA-256
 * e usata dalla volta dopo. Se una versione scaricata non parte, si torna a quella inclusa e non si riprova con la stessa.
 */
final class Updater {
    static final int BRIDGE = 1;                              // funzioni offerte alla pagina: una pagina che ne vuole di più recenti non si scarica
    private static final String SITE = "https://futsafe.github.io/FUTSAFE/palmhr/";
    static String base = SITE;                                // cambia solo nelle prove automatiche della versione di debug
    private static final long EVERY = 30 * 60 * 1000L;
    private static final int MAX = 8 * 1024 * 1024;

    private static File chosen;                               // null = quella inclusa
    private static int build;
    private static long last;
    private static boolean busy;

    private Updater() { }

    private static SharedPreferences mem() { return App.it.getSharedPreferences("aggiornamenti", Context.MODE_PRIVATE); }
    private static File dir() { return new File(App.it.getFilesDir(), "www"); }

    private static byte[] all(InputStream in, int max) throws IOException {
        try (InputStream i = in) {
            ByteArrayOutputStream o = new ByteArrayOutputStream();
            byte[] b = new byte[65536];
            for (int n; (n = i.read(b)) > 0; ) { o.write(b, 0, n); if (o.size() > max) throw new IOException("file troppo grande"); }
            return o.toByteArray();
        }
    }
    private static JSONObject json(InputStream in) throws IOException, JSONException { return new JSONObject(new String(all(in, 65536), StandardCharsets.UTF_8)); }

    static String sha256(byte[] b) {
        try {
            StringBuilder s = new StringBuilder();
            for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x & 255));
            return s.toString();
        } catch (NoSuchAlgorithmException e) { throw new IllegalStateException(e); }
    }

    /** Sceglie quale pagina caricare; una scaricata resta «in prova» finché non dice di essere partita. */
    static void choose() {
        int own = 0, got = 0;
        try { own = json(App.it.getAssets().open("www/version.json")).getInt("build"); } catch (IOException | JSONException e) { Log.w(Web.TAG, "versione inclusa", e); }
        File p = new File(dir(), "index.html"), v = new File(dir(), "version.json");
        if (p.isFile() && v.isFile()) { try { got = json(new FileInputStream(v)).getInt("build"); } catch (IOException | JSONException e) { got = 0; } }
        SharedPreferences m = mem();
        int tries = m.getInt("trial", 0) == got ? m.getInt("tries", 0) : 0;
        if (got > own && tries >= 3) {
            Log.e(Web.TAG, "la versione " + got + " non è partita: torno a quella inclusa");
            m.edit().putInt("bad", got).putInt("tries", 0).commit();
            wipe(p); wipe(v);
            got = 0;
        }
        if (got > own) { chosen = p; build = got; m.edit().putInt("trial", got).putInt("tries", tries + 1).commit(); }
        else { chosen = null; build = own; if (got > 0) { wipe(p); wipe(v); } }
        Log.i(Web.TAG, "interfaccia " + build + (chosen == null ? " inclusa" : " scaricata"));
    }
    /** La pagina caricata non funziona: se era scaricata la scarta e passa a quella inclusa. */
    static boolean reject() {
        if (chosen == null) return false;
        mem().edit().putInt("trial", build).putInt("tries", 3).commit();
        choose();
        return true;
    }
    private static void wipe(File f) { if (f.exists() && !f.delete()) Log.w(Web.TAG, "non eliminato: " + f); }

    static InputStream page() throws IOException { return chosen != null ? new FileInputStream(chosen) : App.it.getAssets().open("www/index.html"); }

    /** Chiamato dalla pagina quando ha finito di avviarsi. */
    static void works() { mem().edit().putInt("tries", 0).apply(); }

    static void check(boolean now) {
        long t = SystemClock.elapsedRealtime();
        if (busy || (!now && last != 0 && t - last < EVERY)) return;
        last = t; busy = true;
        new Thread(() -> { try { look(); } catch (IOException | JSONException | RuntimeException e) { Log.i(Web.TAG, "aggiornamenti: " + e.getMessage()); } finally { busy = false; } }, "aggiornamenti").start();
    }

    private static byte[] get(String url, int max) throws IOException {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(12000); c.setReadTimeout(30000); c.setUseCaches(false);
        c.setRequestProperty("Cache-Control", "no-cache");
        try {
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            return all(c.getInputStream(), max);
        } finally { c.disconnect(); }
    }

    private static void look() throws IOException, JSONException {
        JSONObject v = json(new ByteArrayInputStream(get(base + "version.json?t=" + System.currentTimeMillis(), 65536)));
        SharedPreferences m = mem();
        int b = v.getInt("build");
        JSONObject apk = v.optJSONObject("apk");
        if (apk != null && apk.optInt("code") > BuildConfig.VERSION_CODE && System.currentTimeMillis() - m.getLong("apkAsk", 0) > 20 * 3600 * 1000L) {
            m.edit().putLong("apkAsk", System.currentTimeMillis()).apply();
            Web.js("window.palmApk&&palmApk(" + JSONObject.quote(apk.optString("name")) + "," + JSONObject.quote(SITE + "PalmHR.apk") + ")");
        }
        if (b <= build || b == m.getInt("bad", 0) || v.optInt("bridge", 1) > BRIDGE) return;
        byte[] html = get(base + "index.html?b=" + b, MAX);
        if (!sha256(html).equals(v.getString("sha256"))) throw new IOException("impronta diversa: riprovo più tardi");
        File d = dir();
        if (!d.isDirectory() && !d.mkdirs()) throw new IOException("cartella");
        save(new File(d, "index.html"), html);
        save(new File(d, "version.json"), v.toString().getBytes(StandardCharsets.UTF_8));
        Log.i(Web.TAG, "interfaccia " + b + " scaricata");
        Web.js("window.palmUpdate&&palmUpdate(" + JSONObject.quote(v.optString("v")) + ")");
    }

    private static void save(File f, byte[] b) throws IOException {
        File t = new File(f.getPath() + ".tmp");
        try (FileOutputStream o = new FileOutputStream(t)) { o.write(b); o.getFD().sync(); }
        if (!t.renameTo(f)) throw new IOException("scrittura di " + f.getName());
    }
}
