package io.github.futsafe.palmhr;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertFalse;
import static org.junit.Assert.assertTrue;

import org.json.JSONObject;
import org.junit.Test;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;

public class PureTest {
    private static final String HR = "0000180d-0000-1000-8000-00805f9b34fb";
    private static final List<String> NONE = Collections.emptyList();

    @Test public void filtri() throws Exception {
        Match m = Match.from(new JSONObject("{\"filters\":[{\"services\":[\"" + HR + "\"]},{\"prefix\":\"Polar\",\"services\":[]},{\"prefix\":\"Bryton\"}]}"));
        assertTrue(m.ok("Garmin HRM", Arrays.asList(HR, "x")));
        assertTrue(m.ok("Polar H10 1234", NONE));
        assertTrue(m.ok(null, Collections.singletonList(HR)));
        assertFalse(m.ok("Cuffie", NONE));
        assertFalse(m.ok(null, NONE));
        assertFalse(m.ok("La mia Polar", NONE));
        assertTrue(Match.from(new JSONObject("{\"all\":true}")).ok(null, NONE));
        assertFalse(Match.from(new JSONObject("{\"filters\":[{}]}")).ok("X", NONE));
        Match both = Match.from(new JSONObject("{\"filters\":[{\"prefix\":\"Polar\",\"services\":[\"" + HR + "\"]}]}"));
        assertFalse(both.ok("Polar Mouse", NONE));
        assertTrue(both.ok("Polar H10", Collections.singletonList(HR)));
    }

    @Test public void nomi() {
        assertEquals("PalmHR_Mario_2026.csv", Files.clean("PalmHR_Mario_2026.csv"));
        assertEquals("_.._etc_passwd", Files.clean("/../etc/passwd"));
        assertEquals("a_b_c", Files.clean("a:b\nc"));
        assertEquals("PalmHR.dat", Files.clean("..."));
        assertEquals("PalmHR.dat", Files.clean(null));
    }

    @Test public void impronta() {
        assertEquals("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad", Updater.sha256("abc".getBytes(StandardCharsets.US_ASCII)));
    }
}
