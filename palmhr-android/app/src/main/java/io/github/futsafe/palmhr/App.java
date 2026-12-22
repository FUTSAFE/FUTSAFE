package io.github.futsafe.palmhr;

import android.app.Application;
import android.app.NotificationChannel;
import android.app.NotificationManager;

/** Il processo dell'app: resta vivo finché c'è la schermata aperta o una registrazione in corso. */
public final class App extends Application {
    static App it;
    static final String CHANNEL = "rec";

    @Override public void onCreate() {
        super.onCreate();
        it = this;
        NotificationChannel c = new NotificationChannel(CHANNEL, getString(R.string.ch_rec), NotificationManager.IMPORTANCE_LOW);
        c.setDescription(getString(R.string.ch_rec_d));
        c.setShowBadge(false);
        c.setLockscreenVisibility(android.app.Notification.VISIBILITY_PUBLIC);
        getSystemService(NotificationManager.class).createNotificationChannel(c);
    }
}
