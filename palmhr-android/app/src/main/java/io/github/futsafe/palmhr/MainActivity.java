package io.github.futsafe.palmhr;

import android.app.Activity;
import android.bluetooth.BluetoothAdapter;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.SparseArray;
import android.view.View;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.widget.FrameLayout;

import java.util.ArrayList;
import java.util.function.Consumer;

/** L'unica schermata: ospita la pagina, chiede i permessi, apre la scelta dei file. */
public final class MainActivity extends Activity {
    private static final int FILE = 1, ENABLE = 2;
    private FrameLayout box;
    private ValueCallback<Uri[]> files;
    private Consumer<Boolean> enabled;
    private final SparseArray<Consumer<Boolean>> asks = new SparseArray<>();
    private int askId = 100;

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        box = new FrameLayout(this);
        box.setBackgroundColor(Color.BLACK);
        box.setId(android.R.id.primary);
        setContentView(box);
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            box.setOnApplyWindowInsetsListener((v, in) -> {
                Insets i = in.getInsets(WindowInsets.Type.systemBars() | WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(i.left, i.top, i.right, i.bottom);
                return WindowInsets.CONSUMED;
            });
        }
        String test = BuildConfig.DEBUG ? getIntent().getStringExtra("base") : null;
        if (test != null) Updater.base = test;
        attach();
        Updater.check(test != null);
    }

    void attach() {
        Web.attach(this, box);
        applyScreen();
        applyFull();
    }

    void oldWebView() {
        new android.app.AlertDialog.Builder(this).setTitle(R.string.old_title).setMessage(R.string.old_text)
            .setPositiveButton(R.string.old_go, (d, w) -> {
                try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.webview"))); }
                catch (ActivityNotFoundException e) { Web.openOutside("https://play.google.com/store/apps/details?id=com.google.android.webview"); }
            }).setNegativeButton(R.string.cancel, null).show();
    }

    @Override protected void onResume() { super.onResume(); Updater.check(false); }

    @Override protected void onDestroy() {
        if (files != null) { files.onReceiveValue(null); files = null; }
        Web.detach(this);
        super.onDestroy();
    }

    /** Indietro: prima lo gestisce la pagina, altrimenti l'app va in secondo piano senza chiudersi. */
    @Override @SuppressWarnings({"deprecation", "GestureBackNavigation"}) public void onBackPressed() {
        Web.js("window.palmBack?palmBack():false", r -> { if (!"true".equals(r)) moveTaskToBack(true); });
    }

    void applyScreen() {
        if (Web.screenOn) getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
    }

    @SuppressWarnings("deprecation")
    void applyFull() {
        setRequestedOrientation(Web.full && Web.land ? ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE : ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c == null) return;
            if (Web.full) {
                c.setSystemBarsBehavior(WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                c.hide(WindowInsets.Type.systemBars());
            } else c.show(WindowInsets.Type.systemBars());
        } else getWindow().getDecorView().setSystemUiVisibility(Web.full ? View.SYSTEM_UI_FLAG_FULLSCREEN | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY : View.SYSTEM_UI_FLAG_VISIBLE);
    }

    /* ---- permessi ---- */
    static boolean has(String p) { return App.it.checkSelfPermission(p) == PackageManager.PERMISSION_GRANTED; }

    void ask(String[] perms, Consumer<Boolean> then) {
        ArrayList<String> miss = new ArrayList<>();
        for (String p : perms) if (!has(p)) miss.add(p);
        if (miss.isEmpty()) { then.accept(true); return; }
        asks.put(++askId, then);
        requestPermissions(miss.toArray(new String[0]), askId);
    }

    @Override public void onRequestPermissionsResult(int id, String[] perms, int[] res) {
        super.onRequestPermissionsResult(id, perms, res);
        Consumer<Boolean> then = asks.get(id);
        asks.remove(id);
        if (then == null) return;
        boolean all = res.length > 0;
        for (int r : res) all &= r == PackageManager.PERMISSION_GRANTED;
        then.accept(all);
    }

    /* ---- Bluetooth acceso ---- */
    @SuppressWarnings("deprecation")
    void enableBt(Consumer<Boolean> then) {
        BluetoothAdapter a = Ble.get().adapter();
        if (a != null && a.isEnabled()) { then.accept(true); return; }
        enabled = then;
        try { startActivityForResult(new Intent(BluetoothAdapter.ACTION_REQUEST_ENABLE), ENABLE); }
        catch (ActivityNotFoundException | SecurityException e) { enabled = null; then.accept(false); }
    }

    /* ---- file da importare ---- */
    @SuppressWarnings("deprecation")
    void pickFile(ValueCallback<Uri[]> cb, WebChromeClient.FileChooserParams p) {
        if (files != null) files.onReceiveValue(null);
        files = cb;
        Intent i = new Intent(Intent.ACTION_GET_CONTENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
        try { startActivityForResult(i, FILE); }
        catch (ActivityNotFoundException e) { files = null; cb.onReceiveValue(null); }
    }

    @Override protected void onActivityResult(int code, int res, Intent d) {
        super.onActivityResult(code, res, d);
        if (code == FILE && files != null) {
            files.onReceiveValue(res == RESULT_OK && d != null && d.getData() != null ? new Uri[]{d.getData()} : null);
            files = null;
        } else if (code == ENABLE && enabled != null) {
            Consumer<Boolean> then = enabled;
            enabled = null;
            then.accept(res == RESULT_OK);
        }
    }
}
