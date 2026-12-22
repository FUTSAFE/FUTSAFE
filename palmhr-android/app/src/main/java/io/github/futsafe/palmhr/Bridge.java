package io.github.futsafe.palmhr;

import android.annotation.SuppressLint;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.os.PowerManager;
import android.provider.Settings;
import android.util.Base64;
import android.util.Log;
import android.webkit.JavascriptInterface;

import org.json.JSONException;
import org.json.JSONObject;

/** Quello che la pagina può chiedere all'app: window.PalmNative. I metodi arrivano da un thread della WebView e passano a quello principale. */
public final class Bridge {
    private final Handler h = new Handler(Looper.getMainLooper());

    static boolean noLimits() { return App.it.getSystemService(PowerManager.class).isIgnoringBatteryOptimizations(App.it.getPackageName()); }

    @JavascriptInterface public String info() {
        try { return new JSONObject().put("app", BuildConfig.VERSION_NAME).put("code", BuildConfig.VERSION_CODE).put("bridge", Updater.BRIDGE).put("sdk", android.os.Build.VERSION.SDK_INT).put("battery", noLimits()).toString(); }
        catch (JSONException e) { return "{}"; }
    }

    @JavascriptInterface public void bt(String json) { h.post(() -> Ble.get().handle(json)); }

    @JavascriptInterface public void keep(boolean on, String title, String text, boolean paused) { h.post(() -> { if (on) PalmService.keep(title, text, paused); else PalmService.stop(); }); }

    @JavascriptInterface public void screenOn(boolean on) { h.post(() -> { Web.screenOn = on; if (Web.host != null) Web.host.applyScreen(); }); }

    @JavascriptInterface public void full(boolean on, boolean land) { h.post(() -> { Web.full = on; Web.land = land; if (Web.host != null) Web.host.applyFull(); }); }

    /* ---- file: aperti, riempiti a pezzi, chiusi in Download (e, se richiesto, passati al menu di condivisione) ---- */
    @JavascriptInterface public int fileOpen(String name, String mime) { return Files.open(name, mime); }
    @JavascriptInterface public void fileData(int id, String b64) { Files.add(id, Base64.decode(b64, Base64.NO_WRAP)); }
    @JavascriptInterface public boolean fileClose(int id, boolean share, String title, String text) {
        Uri u = Files.close(id);
        if (u == null) return false;
        if (share) share(title, text, u, Files.mime(id));
        return true;
    }

    @JavascriptInterface public void shareText(String title, String text) { share(title, text, null, "text/plain"); }

    private void share(String title, String text, Uri u, String mime) {
        Intent i = new Intent(Intent.ACTION_SEND).setType(mime).putExtra(Intent.EXTRA_SUBJECT, title).putExtra(Intent.EXTRA_TEXT, text);
        if (u != null) { i.putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION); i.setClipData(ClipData.newRawUri(title, u)); }
        h.post(() -> { if (Web.host != null) Web.host.startActivity(Intent.createChooser(i, title)); });
    }

    @JavascriptInterface public void copy(String text) { h.post(() -> App.it.getSystemService(ClipboardManager.class).setPrimaryClip(ClipData.newPlainText("PalmHR", text))); }

    @SuppressLint("BatteryLife")
    @JavascriptInterface public void battery() {
        h.post(() -> {
            if (Web.host == null) return;
            try { Web.host.startActivity(new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + App.it.getPackageName()))); }
            catch (ActivityNotFoundException | SecurityException e) {
                try { Web.host.startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + App.it.getPackageName()))); }
                catch (ActivityNotFoundException x) { Log.w(Web.TAG, "impostazioni", x); }
            }
        });
    }

    @JavascriptInterface public void open(String url) { h.post(() -> Web.openOutside(url)); }
    @JavascriptInterface public void ready() { h.post(Updater::works); }
    @JavascriptInterface public void reload() { h.post(Web::reload); }
}
