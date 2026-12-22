package io.github.futsafe.palmhr;

import org.json.JSONArray;
import org.json.JSONException;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

/** Filtri della ricerca, con le regole di Web Bluetooth: basta che ne valga uno; dentro un filtro valgono tutte le condizioni. */
final class Match {
    private static final class Rule { final List<String> services = new ArrayList<>(); String name = "", prefix = ""; }
    private final List<Rule> rules = new ArrayList<>();
    final boolean all;

    private Match(boolean all) { this.all = all; }

    static Match from(JSONObject q) throws JSONException {
        Match m = new Match(q.optBoolean("all"));
        JSONArray f = q.optJSONArray("filters");
        for (int i = 0; f != null && i < f.length(); i++) {
            JSONObject o = f.getJSONObject(i);
            Rule r = new Rule();
            r.name = o.optString("name", "");
            r.prefix = o.optString("prefix", "");
            JSONArray s = o.optJSONArray("services");
            for (int k = 0; s != null && k < s.length(); k++) r.services.add(s.getString(k).toLowerCase(java.util.Locale.ROOT));
            m.rules.add(r);
        }
        return m;
    }

    boolean ok(String name, Collection<String> services) {
        if (all) return true;
        for (Rule r : rules) {
            if (r.services.isEmpty() && r.name.isEmpty() && r.prefix.isEmpty()) continue;
            if (!r.name.isEmpty() && !r.name.equals(name)) continue;
            if (!r.prefix.isEmpty() && (name == null || !name.startsWith(r.prefix))) continue;
            if (!services.containsAll(r.services)) continue;
            return true;
        }
        return false;
    }
}
