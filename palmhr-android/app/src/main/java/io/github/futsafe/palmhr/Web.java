package io.github.futsafe.palmhr;

import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.content.MutableContextWrapper;
import android.content.pm.ApplicationInfo;
import android.graphics.Color;
import android.net.Uri;
import android.os.Handler;
import android.os.Looper;
import android.util.Log;
import android.view.ViewGroup;
import android.webkit.ConsoleMessage;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Map;

/**
 * L'interfaccia di PalmHR in una WebView che appartiene al processo e non alla schermata: se chiudi l'app durante una registrazione la
 * schermata sparisce, la pagina resta viva con i suoi dati e alla riapertura si riattacca com'era. Tutto sul thread principale.
 */
final class Web {
    static final String TAG = "PalmHR";
    private static final String HOST = "appassets.androidplatform.net";   // dominio riservato da Android ai contenuti locali
    static final String PAGE = "https://" + HOST + "/www/index.html";

    static MainActivity host;
    static boolean screenOn, full, land;
    private static WebView view;
    private static final Handler MAIN = new Handler(Looper.getMainLooper());

    private Web() { }

    static void attach(MainActivity a, ViewGroup box) {
        host = a;
        if (view == null) create();
        ((MutableContextWrapper) view.getContext()).setBaseContext(a);
        if (view.getParent() instanceof ViewGroup) ((ViewGroup) view.getParent()).removeView(view);
        box.addView(view, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
        view.requestFocus();
    }

    /** La schermata si chiude: con una registrazione in corso la pagina resta viva senza schermata, altrimenti si libera tutto. */
    static void detach(MainActivity a) {
        if (host != a) return;
        host = null;
        if (view == null) return;
        if (view.getParent() instanceof ViewGroup) ((ViewGroup) view.getParent()).removeView(view);
        ((MutableContextWrapper) view.getContext()).setBaseContext(App.it);
        if (!PalmService.on) destroy();
    }

    static void destroy() {
        WebView w = view;
        view = null;
        screenOn = full = land = false;
        Ble.get().closeAll();
        if (w != null) {
            if (w.getParent() instanceof ViewGroup) ((ViewGroup) w.getParent()).removeView(w);
            w.destroy();
        }
    }

    static void reload() {
        if (view == null || PalmService.on) return;
        Ble.get().closeAll();
        Updater.choose();
        view.clearCache(true);
        view.loadUrl(PAGE);
    }

    static void js(String code) { js(code, null); }

    static void js(String code, ValueCallback<String> then) {
        if (Looper.myLooper() != Looper.getMainLooper()) { MAIN.post(() -> js(code, then)); return; }
        if (view != null) view.evaluateJavascript(code, then);
        else if (then != null) then.onReceiveValue("null");
    }

    private static void create() {
        Ble.get().closeAll();
        Updater.choose();
        boolean debug = (App.it.getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        WebView.setWebContentsDebuggingEnabled(debug);
        WebView w = new WebView(new MutableContextWrapper(App.it));
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setSupportMultipleWindows(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setUseWideViewPort(true);
        s.setLoadWithOverviewMode(true);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        w.setBackgroundColor(Color.BLACK);
        w.setVisibility(android.view.View.INVISIBLE);                             // si mostra quando la pagina è disegnata
        w.setOverScrollMode(WebView.OVER_SCROLL_NEVER);
        w.setRendererPriorityPolicy(WebView.RENDERER_PRIORITY_IMPORTANT, false);   // importante anche quando non si vede
        w.addJavascriptInterface(new Bridge(), "PalmNative");
        w.setWebViewClient(new Client());
        w.setWebChromeClient(new Chrome());
        view = w;
        w.loadUrl(PAGE);
    }

    private static final class Client extends WebViewClient {
        /** Solo i file dell'app: la pagina (inclusa nell'APK o l'ultima scaricata) e le icone. */
        @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest q) {
            Uri u = q.getUrl();
            if (!HOST.equals(u.getHost())) return null;
            String p = u.getPath() == null ? "" : u.getPath();
            Map<String, String> head = new HashMap<>();
            head.put("Cache-Control", "no-store");
            try {
                if (p.equals("/www/index.html") || p.equals("/www/")) return new WebResourceResponse("text/html", "utf-8", 200, "OK", head, Updater.page());
                if (p.matches("/www/[A-Za-z0-9._-]+\\.png")) {
                    InputStream in = App.it.getAssets().open(p.substring(1));
                    return new WebResourceResponse("image/png", null, 200, "OK", head, in);
                }
            } catch (IOException e) { Log.w(TAG, "file mancante: " + p); }
            return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", head, new ByteArrayInputStream(new byte[0]));
        }

        @Override public void onPageCommitVisible(WebView v, String url) { v.setVisibility(android.view.View.VISIBLE); }

        /** La pagina è partita? Se una versione scaricata non parte si torna a quella inclusa; se non parte nemmeno quella, la WebView è troppo vecchia. */
        @Override public void onPageFinished(WebView v, String url) {
            if (!PAGE.equals(url)) return;
            v.evaluateJavascript("typeof window.palmBack", r -> {
                if (v != view || "\"function\"".equals(r)) return;
                if (Updater.reject()) { v.clearCache(true); v.loadUrl(PAGE); }
                else if (host != null) host.oldWebView();
            });
        }

        @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest q) {
            if (HOST.equals(q.getUrl().getHost())) return false;
            openOutside(q.getUrl().toString());
            return true;
        }

        /** Il processo che disegna la pagina è stato chiuso dal sistema: si ricrea. La sessione si recupera come dopo un'interruzione. */
        @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail d) {
            Log.e(TAG, "pagina chiusa dal sistema, crash=" + d.didCrash());
            MainActivity a = host;
            if (v == view) destroy();
            PalmService.stop();
            if (a != null) a.attach();
            return true;
        }
    }

    private static final class Chrome extends WebChromeClient {
        @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
            if (host == null) return false;
            host.pickFile(cb, p);
            return true;
        }

        @Override public boolean onConsoleMessage(ConsoleMessage m) {
            if (m.messageLevel() == ConsoleMessage.MessageLevel.ERROR) Log.e(TAG, "js: " + m.message() + " @" + m.lineNumber());
            return true;
        }
    }

    static void openOutside(String url) {
        if (url == null || !(url.startsWith("https://") || url.startsWith("http://"))) return;
        try { App.it.startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); }
        catch (ActivityNotFoundException e) { Log.w(TAG, "nessun browser"); }
    }
}
