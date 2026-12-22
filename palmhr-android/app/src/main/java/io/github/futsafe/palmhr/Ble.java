package io.github.futsafe.palmhr;

import android.Manifest;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothGatt;
import android.bluetooth.BluetoothGattCallback;
import android.bluetooth.BluetoothGattCharacteristic;
import android.bluetooth.BluetoothGattDescriptor;
import android.bluetooth.BluetoothGattService;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothProfile;
import android.bluetooth.BluetoothStatusCodes;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.util.Base64;
import android.util.Log;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Bluetooth delle fasce. La pagina manda richieste {id, op, …}; le risposte e i dati tornano a PalmBridge. I collegamenti appartengono al
 * processo, non alla schermata. Tutto passa dal thread principale; per ogni fascia le operazioni vanno in fila, una alla volta.
 */
final class Ble {
    private static final UUID CCCD = UUID.fromString("00002902-0000-1000-8000-00805f9b34fb");
    private static Ble it;
    static Ble get() { if (it == null) it = new Ble(); return it; }

    private final Handler h = new Handler(Looper.getMainLooper());
    private final Map<String, Link> links = new LinkedHashMap<>();
    private final SharedPreferences mem = App.it.getSharedPreferences("fasce", Context.MODE_PRIVATE);
    private Chooser chooser;

    private Ble() {
        BroadcastReceiver r = new BroadcastReceiver() {
            @Override public void onReceive(Context c, Intent i) {
                int st = i.getIntExtra(BluetoothAdapter.EXTRA_STATE, -1);
                if (st == BluetoothAdapter.STATE_TURNING_OFF || st == BluetoothAdapter.STATE_OFF) for (Link l : new ArrayList<>(links.values())) l.radioOff();
                else if (st == BluetoothAdapter.STATE_ON) for (Link l : new ArrayList<>(links.values())) l.radioOn();
            }
        };
        IntentFilter f = new IntentFilter(BluetoothAdapter.ACTION_STATE_CHANGED);
        if (Build.VERSION.SDK_INT >= 33) App.it.registerReceiver(r, f, Context.RECEIVER_NOT_EXPORTED); else App.it.registerReceiver(r, f);
    }

    BluetoothAdapter adapter() { BluetoothManager m = App.it.getSystemService(BluetoothManager.class); return m == null ? null : m.getAdapter(); }

    static String[] perms() {
        return Build.VERSION.SDK_INT >= 31 ? new String[]{Manifest.permission.BLUETOOTH_SCAN, Manifest.permission.BLUETOOTH_CONNECT}
            : new String[]{Manifest.permission.ACCESS_FINE_LOCATION, Manifest.permission.ACCESS_COARSE_LOCATION};
    }
    private static boolean mayConnect() { return Build.VERSION.SDK_INT < 31 || MainActivity.has(Manifest.permission.BLUETOOTH_CONNECT); }

    /* ---- risposte alla pagina ---- */
    private static void ok(int id, JSONObject r) { Web.js("PalmBridge.ok(" + id + "," + (r == null ? "null" : r.toString()) + ")"); }
    private static void err(int id, String name, String msg) { Web.js("PalmBridge.err(" + id + "," + JSONObject.quote(name) + "," + JSONObject.quote(msg) + ")"); }
    private static void lost(int id) { err(id, "NetworkError", "GATT Server is disconnected."); }

    void handle(String json) {
        int id = 0;
        try {
            JSONObject q = new JSONObject(json);
            id = q.getInt("id");
            String op = q.getString("op");
            switch (op) {
                case "scan": scan(id, q); return;
                case "known": known(id); return;
                case "connect": connect(id, q.getString("d")); return;
                case "disconnect": {
                    Link l = links.remove(q.getString("d"));
                    if (l != null) l.drop();
                    ok(id, null);
                    return;
                }
                default: {
                    Link l = links.get(q.getString("d"));
                    if (l == null || !l.ready) { lost(id); return; }
                    l.add(new Op(id, op, UUID.fromString(q.getString("s")), UUID.fromString(q.getString("c")), q.has("v") ? Base64.decode(q.getString("v"), Base64.NO_WRAP) : null, q.optBoolean("r", true)));
                }
            }
        } catch (JSONException | IllegalArgumentException e) { Log.e(Web.TAG, "richiesta non valida", e); err(id, "TypeError", String.valueOf(e.getMessage())); }
    }

    void closeAll() {
        if (chooser != null) { chooser.dismiss(); chooser = null; }
        for (Link l : new ArrayList<>(links.values())) l.drop();
        links.clear();
    }

    /* ---- ricerca ---- */
    private void scan(int id, JSONObject q) throws JSONException {
        MainActivity a = Web.host;
        if (a == null) { err(id, "NotFoundError", "schermata chiusa"); return; }
        if (adapter() == null) { err(id, "NotSupportedError", "Questo telefono non ha il Bluetooth."); return; }
        Match m = Match.from(q);
        a.ask(perms(), yes -> {
            if (!yes) {
                err(id, "NotAllowedError", Build.VERSION.SDK_INT >= 31 ? "Per trovare le fasce serve il permesso «Dispositivi nelle vicinanze»: Impostazioni di Android › App › PalmHR › Autorizzazioni."
                    : "Su questa versione di Android la ricerca Bluetooth richiede il permesso di posizione: Impostazioni di Android › App › PalmHR › Autorizzazioni.");
                return;
            }
            a.enableBt(on -> {
                if (!on || Web.host != a) { err(id, "NetworkError", "Il Bluetooth è spento."); return; }
                if (chooser != null) chooser.dismiss();
                chooser = new Chooser(a, m, mem, new Chooser.Done() {
                    @Override public void pick(String addr, String name) {
                        chooser = null;
                        mem.edit().putString(addr, name).apply();
                        try { ok(id, new JSONObject().put("d", addr).put("n", name)); } catch (JSONException e) { lost(id); }
                    }
                    @Override public void none(String why) { chooser = null; err(id, why == null ? "NotFoundError" : "NetworkError", why == null ? "User cancelled the requestDevice() chooser." : why); }
                });
                chooser.show();
            });
        });
    }

    private void known(int id) throws JSONException {
        JSONArray l = new JSONArray();
        for (Map.Entry<String, ?> e : mem.getAll().entrySet()) l.put(new JSONArray().put(e.getKey()).put(String.valueOf(e.getValue())));
        ok(id, new JSONObject().put("l", l));
    }

    private void connect(int id, String d) {
        if (!BluetoothAdapter.checkBluetoothAddress(d)) { err(id, "NotFoundError", "indirizzo non valido"); return; }
        Runnable go = () -> {
            Link l = links.get(d);
            if (l == null) { l = new Link(d); links.put(d, l); }
            l.connect(id);
        };
        if (mayConnect()) go.run();
        else if (Web.host != null) Web.host.ask(perms(), yes -> { if (yes) go.run(); else err(id, "NotAllowedError", "Permesso «Dispositivi nelle vicinanze» non concesso."); });
        else lost(id);
    }

    private static final class Op {
        final int id; final String kind; final UUID s, c; final byte[] v; final boolean r; int again;
        Op(int id, String kind, UUID s, UUID c, byte[] v, boolean r) { this.id = id; this.kind = kind; this.s = s; this.c = c; this.v = v; this.r = r; }
    }

    /** Una fascia. La connessione chiesta dalla pagina resta in attesa finché la fascia risponde: prima tentativi diretti, poi attesa in secondo piano. */
    private final class Link extends BluetoothGattCallback {
        final String d;
        private BluetoothGatt g;
        private int want, tries;
        private boolean auto, dead;
        boolean ready;
        private final ArrayDeque<Op> q = new ArrayDeque<>();
        private Op cur;

        Link(String d) { this.d = d; }

        private final Runnable late = () -> { if (!ready && want != 0) { auto = true; shut(); again(400); } };
        private final Runnable openNow = this::open;
        private final Runnable goOn = this::settled;
        private final Runnable nextOp = this::next;
        private final Runnable slow = () -> { if (cur != null) { Log.w(Web.TAG, Link.this.d + ": nessuna risposta a " + cur.kind); fail("NetworkError", "La fascia non risponde."); } };
        private final Runnable rssi = new Runnable() { @Override public void run() { if (ready && g != null) { try { if (Web.host != null) g.readRemoteRssi(); } catch (RuntimeException e) { /* si riprova */ } h.postDelayed(this, 3000); } } };

        void connect(int id) {
            if (ready) { answer(id); return; }
            if (want != 0) err(want, "AbortError", "connessione sostituita");
            want = id; tries = 0; auto = false; dead = false;
            if (g == null) open();
        }

        private void again(long ms) { h.removeCallbacks(openNow); h.postDelayed(openNow, ms); }

        private void open() {
            h.removeCallbacks(late); h.removeCallbacks(openNow);
            BluetoothAdapter a = adapter();
            if (dead || want == 0 || g != null) return;
            if (a == null || !a.isEnabled() || !mayConnect()) return;                 // riparte da radioOn()
            try { g = a.getRemoteDevice(d).connectGatt(App.it, auto, this, BluetoothDevice.TRANSPORT_LE); } catch (RuntimeException e) { Log.e(Web.TAG, d, e); }
            if (g == null) { again(3000); return; }
            if (!auto) h.postDelayed(late, 12000);
        }

        /** Chiude il collegamento e fa fallire le operazioni in corso. */
        private void shut() {
            BluetoothGatt x = g;
            g = null; ready = false;
            h.removeCallbacks(late); h.removeCallbacks(goOn); h.removeCallbacks(slow); h.removeCallbacks(rssi); h.removeCallbacks(nextOp);
            if (x != null) { try { x.disconnect(); x.close(); } catch (RuntimeException e) { Log.w(Web.TAG, "chiusura", e); } }
            if (cur != null) { lost(cur.id); cur = null; }
            while (!q.isEmpty()) lost(q.poll().id);
        }

        void drop() {
            dead = true;
            h.removeCallbacks(openNow);
            if (want != 0) { err(want, "AbortError", "connessione annullata"); want = 0; }
            shut();
        }

        void radioOff() { boolean was = ready; shut(); if (was) Web.js("PalmBridge.gone(" + JSONObject.quote(d) + ")"); }
        void radioOn() { if (want != 0 && g == null) again(800); }

        @Override public void onConnectionStateChange(BluetoothGatt x, int status, int state) {
            h.post(() -> {
                if (x != g) { try { x.close(); } catch (RuntimeException e) { /* già chiuso */ } return; }
                if (state == BluetoothProfile.STATE_CONNECTED && status == BluetoothGatt.GATT_SUCCESS) {
                    h.postDelayed(() -> { if (x == g && !ready && !x.discoverServices()) retry(); }, 250);
                } else if (state == BluetoothProfile.STATE_DISCONNECTED || status != BluetoothGatt.GATT_SUCCESS) {
                    boolean was = ready;
                    Log.i(Web.TAG, d + ": scollegata, stato " + status);
                    shut();
                    if (was) Web.js("PalmBridge.gone(" + JSONObject.quote(d) + ")");
                    if (want != 0) { if (++tries >= 3) auto = true; again(auto ? 900 : 500); }
                }
            });
        }

        private void retry() { shut(); if (++tries >= 3) auto = true; again(700); }

        @Override public void onServicesDiscovered(BluetoothGatt x, int status) {
            h.post(() -> {
                if (x != g || ready) return;
                if (status != BluetoothGatt.GATT_SUCCESS || x.getServices().isEmpty()) { retry(); return; }
                h.postDelayed(goOn, 2000);                                            // qualche fascia non risponde alla richiesta di MTU
                if (!x.requestMtu(517)) settled();
            });
        }

        @Override public void onMtuChanged(BluetoothGatt x, int mtu, int status) { h.post(() -> { if (x == g && !ready) settled(); }); }

        private void settled() {
            h.removeCallbacks(goOn);
            if (g == null || ready) return;
            h.removeCallbacks(late);
            ready = true; tries = 0;
            int id = want;
            want = 0;
            if (id != 0) answer(id);
            h.postDelayed(rssi, 1500);
        }

        private void answer(int id) {
            try {
                JSONObject all = new JSONObject();
                for (BluetoothGattService s : g.getServices()) {
                    JSONArray cs = new JSONArray();
                    for (BluetoothGattCharacteristic c : s.getCharacteristics()) cs.put(new JSONArray().put(c.getUuid().toString()).put(c.getProperties()));
                    all.put(s.getUuid().toString(), cs);
                }
                ok(id, new JSONObject().put("s", all));
            } catch (JSONException e) { lost(id); }
        }

        /* ---- operazioni in fila ---- */
        void add(Op o) { q.add(o); next(); }

        private void next() {
            if (cur != null || !ready || q.isEmpty()) return;
            cur = q.poll();
            BluetoothGattService s = g.getService(cur.s);
            BluetoothGattCharacteristic c = s == null ? null : s.getCharacteristic(cur.c);
            if (c == null) { fail("NotFoundError", "Caratteristica assente."); return; }
            h.postDelayed(slow, 10000);
            boolean fine = false;
            try {
                switch (cur.kind) {
                    case "start": case "stop": {
                        boolean on = cur.kind.equals("start");
                        fine = g.setCharacteristicNotification(c, on);
                        BluetoothGattDescriptor k = c.getDescriptor(CCCD);
                        if (fine && k == null) { finish(null); return; }
                        byte[] v = !on ? BluetoothGattDescriptor.DISABLE_NOTIFICATION_VALUE
                            : (c.getProperties() & BluetoothGattCharacteristic.PROPERTY_NOTIFY) != 0 ? BluetoothGattDescriptor.ENABLE_NOTIFICATION_VALUE : BluetoothGattDescriptor.ENABLE_INDICATION_VALUE;
                        fine = fine && put(k, v);
                        break;
                    }
                    case "read": fine = g.readCharacteristic(c); break;
                    case "write": fine = put(c, cur.v == null ? new byte[0] : cur.v, cur.r ? BluetoothGattCharacteristic.WRITE_TYPE_DEFAULT : BluetoothGattCharacteristic.WRITE_TYPE_NO_RESPONSE); break;
                    default: fail("NotSupportedError", cur.kind); return;
                }
            } catch (RuntimeException e) { Log.e(Web.TAG, cur.kind, e); }
            if (fine) return;
            h.removeCallbacks(slow);
            if (cur.again++ < 5) { Op o = cur; cur = null; q.addFirst(o); h.postDelayed(nextOp, 150); }   // stack occupato: si riprova
            else fail("NetworkError", "Operazione Bluetooth non riuscita.");
        }

        @SuppressWarnings("deprecation")
        private boolean put(BluetoothGattDescriptor k, byte[] v) {
            if (Build.VERSION.SDK_INT >= 33) return g.writeDescriptor(k, v) == BluetoothStatusCodes.SUCCESS;
            k.setValue(v);
            return g.writeDescriptor(k);
        }

        @SuppressWarnings("deprecation")
        private boolean put(BluetoothGattCharacteristic c, byte[] v, int type) {
            if (Build.VERSION.SDK_INT >= 33) return g.writeCharacteristic(c, v, type) == BluetoothStatusCodes.SUCCESS;
            c.setWriteType(type);
            c.setValue(v);
            return g.writeCharacteristic(c);
        }

        private void finish(JSONObject r) { h.removeCallbacks(slow); Op o = cur; cur = null; if (o != null) ok(o.id, r); next(); }
        private void fail(String name, String msg) { h.removeCallbacks(slow); Op o = cur; cur = null; if (o != null) err(o.id, name, msg); next(); }
        private void end(BluetoothGatt x, UUID c, int status, byte[] v, String... kinds) {
            h.post(() -> {
                if (x != g || cur == null || !cur.c.equals(c)) return;
                boolean mine = false;
                for (String k : kinds) mine |= k.equals(cur.kind);
                if (!mine) return;
                if ((status == 5 || status == 8 || status == 15) && cur.again++ < 4) {      // la fascia chiede l'abbinamento: Android lo avvia, poi si riprova
                    Op o = cur;
                    cur = null; q.addFirst(o);
                    h.removeCallbacks(slow); h.postDelayed(nextOp, 2500);
                    return;
                }
                if (status != BluetoothGatt.GATT_SUCCESS) { fail(status == 5 || status == 15 ? "SecurityError" : "NetworkError", "Errore GATT " + status); return; }
                try { finish(v == null ? null : new JSONObject().put("v", Base64.encodeToString(v, Base64.NO_WRAP))); } catch (JSONException e) { fail("DataError", "valore"); }
            });
        }

        @Override public void onDescriptorWrite(BluetoothGatt x, BluetoothGattDescriptor k, int status) { end(x, k.getCharacteristic().getUuid(), status, null, "start", "stop"); }
        @Override public void onCharacteristicWrite(BluetoothGatt x, BluetoothGattCharacteristic c, int status) { end(x, c.getUuid(), status, null, "write"); }
        @Override public void onCharacteristicRead(BluetoothGatt x, BluetoothGattCharacteristic c, byte[] v, int status) { end(x, c.getUuid(), status, v.clone(), "read"); }
        @Override @SuppressWarnings("deprecation") public void onCharacteristicRead(BluetoothGatt x, BluetoothGattCharacteristic c, int status) {
            if (Build.VERSION.SDK_INT < 33) end(x, c.getUuid(), status, c.getValue() == null ? new byte[0] : c.getValue().clone(), "read");
        }
        @Override public void onCharacteristicChanged(BluetoothGatt x, BluetoothGattCharacteristic c, byte[] v) { value(x, c, v.clone()); }
        @Override @SuppressWarnings("deprecation") public void onCharacteristicChanged(BluetoothGatt x, BluetoothGattCharacteristic c) {
            if (Build.VERSION.SDK_INT < 33 && c.getValue() != null) value(x, c, c.getValue().clone());
        }
        private void value(BluetoothGatt x, BluetoothGattCharacteristic c, byte[] v) {
            String code = "PalmBridge.val(" + JSONObject.quote(d) + ",\"" + c.getService().getUuid() + "\",\"" + c.getUuid() + "\",\"" + Base64.encodeToString(v, Base64.NO_WRAP) + "\")";
            h.post(() -> { if (x == g) Web.js(code); });
        }
        @Override public void onReadRemoteRssi(BluetoothGatt x, int v, int status) { h.post(() -> { if (x == g && status == BluetoothGatt.GATT_SUCCESS) Web.js("PalmBridge.rssi(" + JSONObject.quote(d) + "," + v + ")"); }); }
    }
}
