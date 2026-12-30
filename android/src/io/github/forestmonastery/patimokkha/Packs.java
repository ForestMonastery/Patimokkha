package io.github.forestmonastery.patimokkha;

import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.RandomAccessFile;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.security.MessageDigest;
import java.util.Map;
import java.util.TreeMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.zip.ZipEntry;
import java.util.zip.ZipFile;
import org.json.JSONObject;

/** The translations on this phone, one ZIP for each language.
 *
 *  An APK cannot be re-signed on a phone, but its "APK Signing Block" may hold extra entries that
 *  the signature does not cover and that Android ignores. A shared copy carries the sender's
 *  language packs there. A pack is used only if its sha256 is in packs.json, which is signed. */
class Packs {
    static final Pattern SCRIPT = Pattern.compile("<script src=\"data/[^\"]*-(en|zh|hi|vi|ja|id|ru)\\.js\"></script>\\n?");
    private static final Pattern FILE = Pattern.compile("data/[^/]*-(en|zh|hi|vi|ja|id|ru)\\.js");
    private static final byte[] MAGIC = "APK Sig Block 42".getBytes();
    private static final int ID = 0x504D0000, PADDING = 0x42726577, MAX = 20000000;
    private final Context ctx;
    private final File dir;
    private final JSONObject shas;
    private final int build;
    private final Map<String, ZipFile> open = new TreeMap<String, ZipFile>();

    Packs(Context c) {
        ctx = c;
        dir = new File(c.getNoBackupFilesDir(), "packs");
        dir.mkdirs();
        try {
            JSONObject j = new JSONObject(new String(Site.read(c.getAssets().open("packs.json")), "UTF-8"));
            shas = j.getJSONObject("packs");
            build = j.getInt("build");
        } catch (Exception e) { throw new RuntimeException(e); }
        // after an install or update: unpack the languages that came with this file
        SharedPreferences p = c.getSharedPreferences("packs", 0);
        long stamp = ShareProvider.apk(c).lastModified();
        if (p.getLong("apk", 0) != stamp) try {
            Block b = new Block(ShareProvider.apk(c));
            for (Map.Entry<Integer, byte[]> e : b.pairs.entrySet()) {
                if ((e.getKey() & 0xFFFF0000) != ID) continue;
                String l = "" + (char) (e.getKey() >> 8 & 255) + (char) (e.getKey() & 255);
                if (good(l, e.getValue())) save(l, e.getValue());
            }
            p.edit().putLong("apk", stamp).apply();
        } catch (Exception e) { android.util.Log.w("Patimokkha", e); }
        File[] all = dir.listFiles();
        if (all != null) for (File f : all) {
            String l = f.getName().substring(0, Math.min(2, f.getName().length()));
            if (f.equals(file(l))) try { open.put(l, new ZipFile(f)); continue; } catch (IOException e) { /* broken */ }
            f.delete();  // belongs to another version of the app
        }
    }

    private File file(String l) { return new File(dir, l + "-" + shas.optString(l, "none") + ".pack"); }

    private boolean good(String l, byte[] b) throws Exception {
        StringBuilder s = new StringBuilder();
        for (byte x : MessageDigest.getInstance("SHA-256").digest(b)) s.append(String.format("%02x", x & 255));
        return s.toString().equals(shas.optString(l));
    }

    private void save(String l, byte[] b) throws IOException {
        File part = new File(dir, l + ".part");
        FileOutputStream o = new FileOutputStream(part);
        try { o.write(b); } finally { o.close(); }
        if (!part.renameTo(file(l))) throw new IOException("rename");
    }

    static String langOf(String f) { Matcher m = FILE.matcher(f); return m.matches() ? m.group(1) : null; }
    synchronized boolean has(String l) { return open.containsKey(l); }
    synchronized String langs() { return android.text.TextUtils.join(",", open.keySet()); }

    InputStream open(String f) throws IOException {
        ZipFile z;
        synchronized (this) { z = open.get(langOf(f)); }
        ZipEntry e = z == null ? null : z.getEntry(f);
        if (e == null) throw new FileNotFoundException(f);
        return z.getInputStream(e);
    }

    /** Downloads one language; throws if it does not arrive whole. */
    void download(String l) throws Exception {
        if (!shas.has(l)) throw new IOException(l);
        if (has(l)) return;
        boolean test = (ctx.getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        HttpURLConnection c = (HttpURLConnection) new URL((test ? "http://localhost:8765/" : Site.URL + "share/packs/") + build + "/" + l + ".pack").openConnection();
        byte[] b;
        try {
            c.setConnectTimeout(15000); c.setReadTimeout(20000);
            if (c.getResponseCode() != 200) throw new IOException("HTTP " + c.getResponseCode());
            b = Site.read(c.getInputStream());
        } finally { c.disconnect(); }
        if (!good(l, b)) throw new IOException("sha256 of " + l);
        synchronized (this) {
            if (has(l)) return;
            save(l, b);
            open.put(l, new ZipFile(file(l)));
        }
    }

    /** Writes this app's APK with the languages on this phone inside. */
    synchronized void writeApk(File out) throws IOException {
        Block b = new Block(ShareProvider.apk(ctx));
        for (Integer k : b.pairs.keySet().toArray(new Integer[0])) if ((k & 0xFFFF0000) == ID) b.pairs.remove(k);
        for (String l : open.keySet()) b.pairs.put(ID | l.charAt(0) << 8 | l.charAt(1), Site.read(new FileInputStream(file(l))));
        b.write(out);
    }

    /** The APK Signing Block: entries of [length 8][id 4][value] between the ZIP's files and its directory. */
    private static class Block {
        final File apk;
        final Map<Integer, byte[]> pairs = new java.util.LinkedHashMap<Integer, byte[]>();
        long start, dir, end;  // where the block, the ZIP directory and the ZIP's end record begin

        Block(File f) throws IOException {
            apk = f;
            RandomAccessFile r = new RandomAccessFile(f, "r");
            try {
                end = r.length() - 22;  // build.sh writes no ZIP comment
                ByteBuffer e = read(r, end, 22);
                dir = e.getInt(16) & 0xFFFFFFFFL;
                ByteBuffer foot = read(r, dir - 24, 24);
                long size = foot.getLong(0);
                for (int i = 0; i < 16; i++) if (foot.get(8 + i) != MAGIC[i]) throw new IOException("no signing block");
                if (e.getInt(0) != 0x06054b50 || size < 24 || size > 8L * MAX) throw new IOException("signing block");
                start = dir - size - 8;
                ByteBuffer b = read(r, start + 8, (int) (size - 24));
                while (b.remaining() > 0) {
                    byte[] v = new byte[(int) (b.getLong() - 4)];
                    int id = b.getInt();
                    b.get(v);
                    if (id != PADDING) pairs.put(id, v);
                }
            } catch (RuntimeException x) { throw new IOException(x); } finally { r.close(); }
        }

        private static ByteBuffer read(RandomAccessFile r, long at, int n) throws IOException {
            byte[] b = new byte[n];
            r.seek(at); r.readFully(b);
            return ByteBuffer.wrap(b).order(ByteOrder.LITTLE_ENDIAN);
        }

        void write(File out) throws IOException {
            int n = 32 + 12;
            for (byte[] v : pairs.values()) n += 12 + v.length;
            int pad = (4096 - n % 4096) % 4096, size = n + pad - 8;
            ByteBuffer b = ByteBuffer.allocate(n + pad).order(ByteOrder.LITTLE_ENDIAN);
            b.putLong(size);
            for (Map.Entry<Integer, byte[]> e : pairs.entrySet()) b.putLong(e.getValue().length + 4).putInt(e.getKey()).put(e.getValue());
            b.putLong(pad + 4).putInt(PADDING).put(new byte[pad]);
            b.putLong(size).put(MAGIC);
            RandomAccessFile r = new RandomAccessFile(apk, "r");
            FileOutputStream o = new FileOutputStream(out);
            try {
                byte[] buf = new byte[65536];
                r.seek(0);
                for (long left = start; left > 0;) { int k = r.read(buf, 0, (int) Math.min(buf.length, left)); if (k < 0) throw new IOException("short"); o.write(buf, 0, k); left -= k; }
                o.write(b.array());
                o.write(read(r, dir, (int) (end - dir)).array());
                ByteBuffer e = read(r, end, 22);
                e.putInt(16, (int) (start + b.capacity()));
                o.write(e.array());
            } finally { r.close(); o.close(); }
        }
    }
}
