package io.github.forestmonastery.patimokkha;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.util.zip.Deflater;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

/** Hands this app's own APK to other apps: as Patimokkha.apk, or inside Patimokkha.zip because
 *  Android's Bluetooth receiver takes .zip files but refuses .apk files. Also hands over the file of error reports. */
public class ShareProvider extends ContentProvider {
    static final String BASE = "content://io.github.forestmonastery.patimokkha.share/";
    static final String APK = "Patimokkha.apk", ZIP = "Patimokkha.zip";
    static final String APK_TYPE = "application/vnd.android.package-archive", ZIP_TYPE = "application/zip", REPORT_TYPE = "text/html";

    static File apk(Context c) { return new File(c.getApplicationInfo().sourceDir); }
    private static File made(Context c, String name) { return new File(new File(c.getCacheDir(), "share"), name); }

    /** Builds the file to send: this app with the languages that are on this phone. */
    static synchronized void make(Context c, Packs packs, boolean zip) throws IOException {
        File dir = new File(c.getCacheDir(), "share"), key = new File(dir, "key-" + apk(c).lastModified() + "-" + packs.langs());
        if (!key.exists()) {
            File[] old = dir.listFiles();
            if (old != null) for (File f : old) f.delete();
            dir.mkdirs();
            packs.writeApk(made(c, APK));
            if (!key.createNewFile()) throw new IOException("key");
        }
        File out = made(c, ZIP);
        if (!zip || out.exists()) return;
        File part = new File(dir, "zip.part");
        ZipOutputStream z = new ZipOutputStream(new FileOutputStream(part));
        try {
            z.setLevel(Deflater.NO_COMPRESSION);
            z.putNextEntry(new ZipEntry(APK));
            InputStream in = new FileInputStream(made(c, APK));
            try { copy(in, z); } finally { in.close(); }
            z.closeEntry();
        } finally { z.close(); }
        if (!part.renameTo(out)) throw new IOException("rename");
    }

    private static File reports(Context c) { return new File(c.getCacheDir(), "reports"); }
    private static boolean isReport(String n) { return n != null && n.matches("patimokkha-waradi-[0-9-]+\\.html"); }

    /** Keeps the reports as a file (only the newest one) and returns its address for other apps. */
    static Uri report(Context c, String name, String text) throws IOException {
        if (!isReport(name)) throw new IOException("name");
        File dir = reports(c);
        File[] old = dir.listFiles();
        if (old != null) for (File f : old) f.delete();
        dir.mkdirs();
        OutputStream o = new FileOutputStream(new File(dir, name));
        try { o.write(text.getBytes("UTF-8")); } finally { o.close(); }
        return Uri.parse(BASE + name);
    }

    static void copy(InputStream in, OutputStream out) throws IOException {
        byte[] b = new byte[65536];
        for (int n; (n = in.read(b)) > 0;) out.write(b, 0, n);
    }

    private File file(Uri uri) {
        String n = uri.getLastPathSegment();
        return APK.equals(n) || ZIP.equals(n) ? made(getContext(), n) : isReport(n) ? new File(reports(getContext()), n) : null;
    }

    @Override public boolean onCreate() { return true; }

    @Override public String getType(Uri uri) { String n = uri.getLastPathSegment(); return ZIP.equals(n) ? ZIP_TYPE : isReport(n) ? REPORT_TYPE : APK_TYPE; }

    @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
        File f = file(uri);
        if (f == null || !"r".equals(mode)) throw new FileNotFoundException(String.valueOf(uri));
        return ParcelFileDescriptor.open(f, ParcelFileDescriptor.MODE_READ_ONLY);
    }

    @Override public Cursor query(Uri uri, String[] cols, String sel, String[] args, String sort) {
        File f = file(uri);
        if (cols == null) cols = new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE };
        MatrixCursor m = new MatrixCursor(cols, 1);
        if (f == null) return m;
        Object[] row = new Object[cols.length];
        for (int i = 0; i < cols.length; i++)
            row[i] = OpenableColumns.DISPLAY_NAME.equals(cols[i]) ? uri.getLastPathSegment() : OpenableColumns.SIZE.equals(cols[i]) ? (Object) f.length() : null;
        m.addRow(row);
        return m;
    }

    @Override public Uri insert(Uri uri, ContentValues v) { throw new UnsupportedOperationException(); }
    @Override public int delete(Uri uri, String s, String[] a) { throw new UnsupportedOperationException(); }
    @Override public int update(Uri uri, ContentValues v, String s, String[] a) { throw new UnsupportedOperationException(); }
}
