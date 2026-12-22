package io.github.futsafe.palmhr;

import android.Manifest;
import android.annotation.TargetApi;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.os.Handler;
import android.os.Looper;
import android.provider.MediaStore;
import android.util.Log;
import android.util.SparseArray;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;

/** Esportazioni: il file si scrive prima nella cache, poi si copia intero in Download/PalmHR. */
final class Files {
    private static final class Out { File tmp; String name, mime; FileOutputStream os; boolean bad; }
    private static final SparseArray<Out> open = new SparseArray<>();
    private static final SparseArray<String> mimes = new SparseArray<>();
    private static int seq;

    private Files() { }

    /** Nome sicuro: niente percorsi né caratteri che il file system rifiuta. */
    static String clean(String n) {
        String s = n == null ? "" : n.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_").trim();
        while (s.startsWith(".")) s = s.substring(1);
        return s.isEmpty() ? "PalmHR.dat" : s.length() > 120 ? s.substring(s.length() - 120) : s;
    }

    static synchronized int open(String name, String mime) {
        Out o = new Out();
        o.name = clean(name);
        o.mime = mime == null || mime.isEmpty() ? "application/octet-stream" : mime.split(";")[0].trim();
        int id = ++seq;
        try { o.tmp = File.createTempFile("out", null, App.it.getCacheDir()); o.os = new FileOutputStream(o.tmp); }
        catch (IOException e) { Log.e(Web.TAG, "file", e); o.bad = true; }
        open.put(id, o); mimes.put(id, o.mime);
        return id;
    }

    static synchronized void add(int id, byte[] b) {
        Out o = open.get(id);
        if (o == null || o.bad) return;
        try { o.os.write(b); } catch (IOException e) { Log.e(Web.TAG, "file", e); o.bad = true; }
    }

    static String mime(int id) { return mimes.get(id, "application/octet-stream"); }

    static Uri close(int id) {
        Out o;
        synchronized (Files.class) { o = open.get(id); open.remove(id); }
        if (o == null) return null;
        try {
            if (o.os != null) o.os.close();
            if (o.bad) return null;
            return Build.VERSION.SDK_INT >= 29 ? store(o) : legacy(o);
        } catch (IOException | RuntimeException e) { Log.e(Web.TAG, "esportazione", e); return null; }
        finally { if (o.tmp != null && !o.tmp.delete()) Log.w(Web.TAG, "file temporaneo rimasto"); }
    }

    private static void copy(File f, OutputStream os) throws IOException {
        if (os == null) throw new IOException("destinazione");
        try (InputStream in = new FileInputStream(f); OutputStream out = os) { byte[] b = new byte[65536]; for (int n; (n = in.read(b)) > 0; ) out.write(b, 0, n); }
    }

    @TargetApi(29)
    private static Uri store(Out o) throws IOException {
        ContentResolver r = App.it.getContentResolver();
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, o.name);
        v.put(MediaStore.MediaColumns.MIME_TYPE, o.mime);
        v.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/PalmHR");
        v.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri u = r.insert(MediaStore.Downloads.EXTERNAL_CONTENT_URI, v);
        if (u == null) throw new IOException("Download non disponibile");
        try { copy(o.tmp, r.openOutputStream(u)); }
        catch (IOException e) { r.delete(u, null, null); throw e; }
        ContentValues done = new ContentValues();
        done.put(MediaStore.MediaColumns.IS_PENDING, 0);
        r.update(u, done, null, null);
        return u;
    }

    /** Android 8 e 9: serve il permesso di scrittura. Gira sul thread della WebView, quindi può aspettare la risposta. */
    @SuppressWarnings("deprecation")
    private static Uri legacy(Out o) throws IOException {
        CountDownLatch asked = new CountDownLatch(1);
        AtomicBoolean yes = new AtomicBoolean();
        new Handler(Looper.getMainLooper()).post(() -> {
            if (Web.host == null) { asked.countDown(); return; }
            Web.host.ask(new String[]{Manifest.permission.WRITE_EXTERNAL_STORAGE}, ok -> { yes.set(ok); asked.countDown(); });
        });
        try { if (!asked.await(90, TimeUnit.SECONDS)) return null; } catch (InterruptedException e) { Thread.currentThread().interrupt(); return null; }
        if (!yes.get()) return null;
        File dir = new File(Environment.getExternalStoragePublicDirectory(Environment.DIRECTORY_DOWNLOADS), "PalmHR");
        if (!dir.isDirectory() && !dir.mkdirs()) throw new IOException("cartella");
        int dot = o.name.lastIndexOf('.');
        String base = dot > 0 ? o.name.substring(0, dot) : o.name, ext = dot > 0 ? o.name.substring(dot) : "";
        File f = new File(dir, o.name);
        for (int k = 1; f.exists(); k++) f = new File(dir, base + " (" + k + ")" + ext);
        copy(o.tmp, new FileOutputStream(f));
        CountDownLatch seen = new CountDownLatch(1);
        AtomicReference<Uri> uri = new AtomicReference<>();
        MediaScannerConnection.scanFile(App.it, new String[]{f.getPath()}, new String[]{o.mime}, (p, u) -> { uri.set(u); seen.countDown(); });
        try { seen.await(8, TimeUnit.SECONDS); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        return uri.get() != null ? uri.get() : Uri.fromFile(f);
    }
}
