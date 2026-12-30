package io.github.forestmonastery.patimokkha;

import android.content.Context;
import android.content.SharedPreferences;
import android.net.Uri;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.HashMap;
import java.util.Map;
import java.util.regex.Matcher;
import org.json.JSONException;
import org.json.JSONObject;

/** Answers the page's requests for the web site from the copy inside the APK (assets/site).
 *  The page runs under the site's real address, so its own service worker updates it from the
 *  internet as in a browser; only files whose hash differs from the copy in the APK are downloaded.
 *  Translations are not in the assets but in language packs (Packs). */
class Site {
    static final String HOST = "forestmonastery.github.io", PATH = "/Patimokkha/", URL = "https://" + HOST + PATH;
    private final Context ctx;
    final Packs packs;
    private final SharedPreferences prefs;
    private final byte[] bundledVersion;
    private final JSONObject bundled;
    private volatile JSONObject latest;  // the hashes in the newest version.json seen

    Site(Context c) {
        ctx = c.getApplicationContext();
        packs = new Packs(ctx);
        prefs = ctx.getSharedPreferences("site", 0);
        try {
            bundledVersion = read(ctx.getAssets().open("site/version.json"));
            bundled = files(bundledVersion);
        } catch (Exception e) { throw new RuntimeException(e); }
        latest = bundled;
        try {
            String s = prefs.getString("version", null);
            if (s != null && time(s.getBytes("UTF-8")) > time(bundledVersion)) latest = files(s.getBytes("UTF-8"));
        } catch (Exception e) { /* keep the bundled list */ }
    }

    private static JSONObject files(byte[] b) throws JSONException, IOException { return new JSONObject(new String(b, "UTF-8")).getJSONObject("files"); }
    private static long time(byte[] b) throws JSONException, IOException { return new JSONObject(new String(b, "UTF-8")).getLong("t"); }

    static boolean owns(Uri u) { return "https".equals(u.getScheme()) && HOST.equals(u.getHost()) && u.getPath() != null && (u.getPath() + "/").startsWith(PATH); }

    private InputStream open(String f) throws IOException {
        return Packs.langOf(f) != null ? packs.open(f) : ctx.getAssets().open("site/" + f);
    }

    boolean has(String f) {
        try { open(f).close(); return true; } catch (IOException e) { return false; }
    }

    /** null = let the WebView load it from the internet. */
    WebResourceResponse answer(WebResourceRequest req) {
        Uri u = req.getUrl();
        if (!"GET".equals(req.getMethod()) || !owns(u)) return null;
        String f = u.getPath().length() <= PATH.length() ? "" : u.getPath().substring(PATH.length());
        if (f.isEmpty()) f = "index.html";
        if (f.equals("version.json")) return version();
        if (!has(f)) return null;
        String mine = bundled.optString(f, null), h = u.getQueryParameter("h");
        if (h != null) return h.equals(mine) ? asset(f) : null;
        // audio and icons without a hash never change under the same name; sw.js is asked from the site first
        boolean newer = mine == null ? f.equals("sw.js") : !mine.equals(latest.optString(f, mine));
        byte[] b = newer ? get(f) : null;
        if (f.equals("index.html")) try {
            // without the scripts of languages that are not on this phone
            String s = new String(b != null ? b : read(open(f)), "UTF-8");
            Matcher m = Packs.SCRIPT.matcher(s);
            StringBuffer o = new StringBuffer();
            while (m.find()) m.appendReplacement(o, packs.has(m.group(1)) ? Matcher.quoteReplacement(m.group()) : "");
            b = m.appendTail(o).toString().getBytes("UTF-8");
        } catch (IOException e) { return null; }
        return b != null ? reply(f, new ByteArrayInputStream(b), false) : asset(f);
    }

    private WebResourceResponse version() {
        byte[] b = get("version.json");
        if (b != null) try {
            JSONObject n = files(b);
            latest = n;
            prefs.edit().putString("version", new String(b, "UTF-8")).apply();
            return reply("version.json", new ByteArrayInputStream(b), false);
        } catch (Exception e) { /* e.g. the login page of a Wi-Fi network */ }
        return reply("version.json", new ByteArrayInputStream(bundledVersion), true);
    }

    private WebResourceResponse asset(String f) {
        try { return reply(f, open(f), false); } catch (IOException e) { return null; }
    }

    private static WebResourceResponse reply(String f, InputStream in, boolean mark) {
        String t = type(f);
        Map<String, String> h = new HashMap<String, String>();
        h.put("Cache-Control", "no-store");
        if (mark) h.put("X-Bundled", "1");
        return new WebResourceResponse(t, t.startsWith("text/") || t.endsWith("json") ? "utf-8" : null, 200, "OK", h, in);
    }

    private static String type(String f) {
        String e = f.substring(f.lastIndexOf('.') + 1);
        return e.equals("html") ? "text/html" : e.equals("js") ? "text/javascript" : e.equals("css") ? "text/css" : e.equals("json") ? "application/json"
            : e.equals("woff2") ? "font/woff2" : e.equals("mp3") ? "audio/mpeg" : e.equals("svg") ? "image/svg+xml" : e.equals("png") ? "image/png" : "application/octet-stream";
    }

    private static byte[] get(String f) {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL(URL + f).openConnection();
            c.setConnectTimeout(6000); c.setReadTimeout(10000); c.setUseCaches(false);
            c.setInstanceFollowRedirects(false);  // a Wi-Fi login page is not the site
            c.setRequestProperty("Cache-Control", "no-cache");
            return c.getResponseCode() == 200 ? read(c.getInputStream()) : null;
        } catch (Exception e) { return null; } finally { if (c != null) c.disconnect(); }
    }

    static byte[] read(InputStream in) throws IOException {
        try { ByteArrayOutputStream o = new ByteArrayOutputStream(); ShareProvider.copy(in, o); return o.toByteArray(); } finally { in.close(); }
    }
}
