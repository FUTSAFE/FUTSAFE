package io.github.futsafe.palmhr;

import android.app.Activity;
import android.app.Dialog;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.le.BluetoothLeScanner;
import android.bluetooth.le.ScanCallback;
import android.bluetooth.le.ScanRecord;
import android.bluetooth.le.ScanResult;
import android.bluetooth.le.ScanSettings;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Typeface;
import android.location.LocationManager;
import android.os.Build;
import android.os.Bundle;
import android.os.Handler;
import android.os.Looper;
import android.os.ParcelUuid;
import android.util.Log;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import java.util.HashSet;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

/** Elenco delle fasce trovate, aggiornato mentre la ricerca è in corso. */
final class Chooser extends Dialog {
    interface Done { void pick(String addr, String name); void none(String why); }

    private static final int INK = 0xFFF3F0E8, INK2 = 0xFFB7B4AA, LINE = 0xFF5A5952;
    private final Match match;
    private final SharedPreferences mem;
    private final Done done;
    private final Handler h = new Handler(Looper.getMainLooper());
    private final Map<String, TextView[]> rows = new LinkedHashMap<>();
    private final Map<String, String> names = new LinkedHashMap<>();
    private final Map<String, Set<String>> services = new LinkedHashMap<>();
    private LinearLayout list;
    private TextView hint;
    private BluetoothLeScanner scanner;
    private boolean over;

    Chooser(Activity a, Match m, SharedPreferences mem, Done d) { super(a, R.style.Chooser); match = m; this.mem = mem; done = d; }

    private int dp(float v) { return Math.round(v * getContext().getResources().getDisplayMetrics().density); }
    private TextView label(String s, float sp, int color, boolean bold) {
        TextView t = new TextView(getContext());
        t.setText(s); t.setTextSize(sp); t.setTextColor(color);
        t.setTypeface(Typeface.create("sans-serif-condensed", bold ? Typeface.BOLD : Typeface.NORMAL));
        return t;
    }

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        LinearLayout box = new LinearLayout(getContext());
        box.setOrientation(LinearLayout.VERTICAL);
        box.setPadding(dp(22), dp(20), dp(22), dp(14));
        box.addView(label(getContext().getString(R.string.scan_title), 26, INK, true));
        hint = label(getContext().getString(R.string.scan_hint), 15, INK2, false);
        hint.setPadding(0, dp(6), 0, dp(10));
        box.addView(hint);
        list = new LinearLayout(getContext());
        list.setOrientation(LinearLayout.VERTICAL);
        ScrollView sc = new ScrollView(getContext());
        sc.addView(list);
        box.addView(sc, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1f));
        TextView busy = label(getContext().getString(R.string.scan_busy), 15, INK2, false);
        busy.setPadding(0, dp(12), 0, dp(4));
        box.addView(busy);
        Button no = new Button(getContext(), null, 0, android.R.style.Widget_Material_Button_Borderless);
        no.setText(R.string.cancel); no.setAllCaps(false); no.setTextColor(INK); no.setTextSize(18);
        no.setTypeface(Typeface.create("sans-serif-condensed", Typeface.BOLD));
        no.setOnClickListener(v -> cancel());
        LinearLayout.LayoutParams p = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT);
        p.gravity = Gravity.END;
        box.addView(no, p);
        setContentView(box, new ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(440)));
        setCanceledOnTouchOutside(false);
        setOnDismissListener(d -> { stop(); finish(null, null); });
    }

    private void finish(String addr, String why) {
        if (over) return;
        over = true;
        if (addr != null) done.pick(addr, names.get(addr)); else done.none(why);
    }

    @Override protected void onStart() {
        super.onStart();
        BluetoothAdapter a = Ble.get().adapter();
        scanner = a == null ? null : a.getBluetoothLeScanner();
        if (Build.VERSION.SDK_INT >= 28 && Build.VERSION.SDK_INT <= 30) {
            LocationManager lm = getContext().getSystemService(LocationManager.class);
            if (lm != null && !lm.isLocationEnabled()) hint.setText("Attiva la posizione del telefono: su questa versione di Android serve alla ricerca Bluetooth.");
        }
        if (scanner == null) { finish(null, "Il Bluetooth è spento."); dismiss(); return; }
        try { scanner.startScan(null, new ScanSettings.Builder().setScanMode(ScanSettings.SCAN_MODE_LOW_LATENCY).build(), found); }
        catch (RuntimeException e) { Log.e(Web.TAG, "ricerca", e); finish(null, "La ricerca non è partita: " + e.getMessage()); dismiss(); }
    }

    @Override protected void onStop() { stop(); super.onStop(); }

    private void stop() {
        BluetoothLeScanner s = scanner;
        scanner = null;
        if (s != null) { try { s.stopScan(found); } catch (RuntimeException e) { Log.w(Web.TAG, "fine ricerca", e); } }
    }

    private final ScanCallback found = new ScanCallback() {
        @Override public void onScanResult(int type, ScanResult r) { h.post(() -> add(r)); }
        @Override public void onBatchScanResults(List<ScanResult> l) { h.post(() -> { for (ScanResult r : l) add(r); }); }
        @Override public void onScanFailed(int code) { h.post(() -> { if (code != SCAN_FAILED_ALREADY_STARTED) { finish(null, "La ricerca non è partita (codice " + code + "). Spegni e riaccendi il Bluetooth e riprova."); dismiss(); } }); }
    };

    private void add(ScanResult r) {
        if (over || list == null) return;
        String addr = r.getDevice().getAddress();
        ScanRecord rec = r.getScanRecord();
        String n = rec == null ? null : rec.getDeviceName();
        if (n == null || n.isEmpty()) { try { n = r.getDevice().getName(); } catch (SecurityException e) { n = null; } }
        if (n == null || n.isEmpty()) n = names.containsKey(addr) ? names.get(addr) : mem.getString(addr, null);
        // nome e servizi possono arrivare in pacchetti diversi: si sommano
        Set<String> sv = services.get(addr);
        if (sv == null) { sv = new HashSet<>(); services.put(addr, sv); }
        if (rec != null && rec.getServiceUuids() != null) for (ParcelUuid u : rec.getServiceUuids()) sv.add(u.getUuid().toString());
        if (!match.ok(n, sv)) return;
        String show = n == null || n.isEmpty() ? (match.all ? getContext().getString(R.string.no_name) + " (" + addr + ")" : "Fascia " + addr) : n;
        names.put(addr, show);
        TextView[] t = rows.get(addr);
        if (t == null) {
            LinearLayout row = new LinearLayout(getContext());
            row.setGravity(Gravity.CENTER_VERTICAL);
            row.setMinimumHeight(dp(56));
            row.setPadding(0, dp(8), 0, dp(8));
            row.setClickable(true);
            row.setFocusable(true);
            t = new TextView[]{label(show, 20, INK, true), label("", 15, INK2, false)};
            t[0].setMaxLines(2);
            row.addView(t[0], new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f));
            row.addView(t[1]);
            row.setOnClickListener(v -> { stop(); finish(addr, null); dismiss(); });
            View line = new View(getContext());
            line.setBackgroundColor(LINE);
            list.addView(line, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, Math.max(1, dp(1))));
            list.addView(row, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT));
            row.setBackgroundColor(Color.BLACK);
            rows.put(addr, t);
        }
        t[0].setText(show);
        t[1].setText((mem.contains(addr) ? "già usata  " : "") + r.getRssi() + " dBm");
    }
}
