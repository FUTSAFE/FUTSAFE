package io.github.futsafe.palmhr;

import android.Manifest;
import android.app.Notification;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Intent;
import android.content.pm.ServiceInfo;
import android.graphics.drawable.Icon;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.util.Log;

/**
 * Servizio in primo piano della registrazione: finché è attivo Android non chiude il processo, quindi fasce e pagina restano vive anche a
 * schermo spento o con l'app chiusa dalle recenti. Tiene sveglia la CPU e dà alla pagina il tempo una volta al secondo.
 */
public final class PalmService extends Service {
    static boolean on;
    private static PalmService self;
    private static String title = "PalmHR", text = "";
    private static boolean paused;
    private static final int ID = 1;
    private static final String TOGGLE = "toggle";

    private PowerManager.WakeLock lock;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Runnable beat = new Runnable() {
        @Override public void run() { Web.js("window.palmTick&&palmTick()"); h.postDelayed(this, 1000); }
    };

    /** Avvia il servizio o aggiorna la notifica. */
    static void keep(String t, String x, boolean p) {
        title = t; text = x; paused = p;
        if (on) { if (self != null) self.note(); return; }
        try {
            App.it.startForegroundService(new Intent(App.it, PalmService.class));
            on = true;
        } catch (RuntimeException e) { Log.e(Web.TAG, "servizio non avviato", e); return; }
        if (Build.VERSION.SDK_INT >= 33 && Web.host != null && !MainActivity.has(Manifest.permission.POST_NOTIFICATIONS))
            Web.host.ask(new String[]{Manifest.permission.POST_NOTIFICATIONS}, ok -> { if (self != null) self.note(); });
    }

    static void stop() {
        if (!on) return;
        on = false;
        if (self != null) self.quit();                       // altrimenti si chiude da solo appena parte
        if (Web.host == null) Web.destroy();
    }

    @Override public void onCreate() {
        super.onCreate();
        self = this;
        PowerManager pm = getSystemService(PowerManager.class);
        lock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "PalmHR:registrazione");
        lock.setReferenceCounted(false);
        lock.acquire(12 * 3600 * 1000L);
        h.postDelayed(beat, 1000);
    }

    @Override public int onStartCommand(Intent i, int flags, int id) {
        try {
            if (Build.VERSION.SDK_INT >= 29) startForeground(ID, build(), ServiceInfo.FOREGROUND_SERVICE_TYPE_CONNECTED_DEVICE);
            else startForeground(ID, build());
        } catch (RuntimeException e) { Log.e(Web.TAG, "primo piano rifiutato", e); }
        if (i != null && TOGGLE.equals(i.getAction())) Web.js("window.palmAction&&palmAction('toggle')");
        if (!on) quit();
        return START_NOT_STICKY;
    }

    private void quit() {
        stopForeground(STOP_FOREGROUND_REMOVE);
        stopSelf();
    }

    private void note() { getSystemService(NotificationManager.class).notify(ID, build()); }

    private Notification build() {
        int im = PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT;
        PendingIntent open = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class).setAction(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK), im);
        Notification.Builder b = new Notification.Builder(this, App.CHANNEL)
            .setSmallIcon(R.drawable.ic_stat).setContentTitle(title).setContentText(text).setContentIntent(open)
            .setOngoing(true).setOnlyAlertOnce(true).setShowWhen(false).setColor(0xFFFF4B2E)
            .setCategory("workout").setVisibility(Notification.VISIBILITY_PUBLIC);
        if (title.startsWith("Registrazione") || title.startsWith("In pausa")) {
            PendingIntent t = PendingIntent.getService(this, 1, new Intent(this, PalmService.class).setAction(TOGGLE), im);
            b.addAction(new Notification.Action.Builder(Icon.createWithResource(this, R.drawable.ic_stat), getString(paused ? R.string.resume : R.string.pause), t).build());
        }
        if (Build.VERSION.SDK_INT >= 31) b.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE);
        return b.build();
    }

    /** App chiusa dalle recenti: la registrazione continua. */
    @Override public void onTaskRemoved(Intent i) { Log.i(Web.TAG, "app chiusa, la registrazione continua"); }

    @Override public void onDestroy() {
        h.removeCallbacks(beat);
        if (lock != null && lock.isHeld()) lock.release();
        self = null;
        super.onDestroy();
    }

    @Override public IBinder onBind(Intent i) { return null; }
}
