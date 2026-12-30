package io.github.forestmonastery.patimokkha;

import android.app.Activity;
import android.content.ClipData;
import android.content.ComponentName;
import android.content.Intent;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.WindowInsets;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.ServiceWorkerClient;
import android.webkit.ServiceWorkerController;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import java.io.OutputStream;

public class MainActivity extends Activity {
    private WebView web;
    private Site site;
    private static final int SAVE = 1;
    private String toSave;  // the report file while the person picks where to keep it

    @Override protected void onCreate(Bundle state) {
        super.onCreate(state);
        site = new Site(this);
        ServiceWorkerController.getInstance().setServiceWorkerClient(new ServiceWorkerClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebResourceRequest r) { return site.answer(r); }
        });
        web = new WebView(this);
        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(0xFF7A320A);
        root.addView(web);
        // Android 15+ draws apps under the system bars; keep the page between them
        root.setOnApplyWindowInsetsListener(new View.OnApplyWindowInsetsListener() {
            @Override public WindowInsets onApplyWindowInsets(View v, WindowInsets i) {
                int l = i.getSystemWindowInsetLeft(), r = i.getSystemWindowInsetRight();
                if (Build.VERSION.SDK_INT >= 28) try {
                    Object cut = WindowInsets.class.getMethod("getDisplayCutout").invoke(i);
                    if (cut != null) {
                        l = Math.max(l, (Integer) cut.getClass().getMethod("getSafeInsetLeft").invoke(cut));
                        r = Math.max(r, (Integer) cut.getClass().getMethod("getSafeInsetRight").invoke(cut));
                    }
                } catch (Exception e) { /* no cutout */ }
                v.setPadding(l, i.getSystemWindowInsetTop(), r, i.getSystemWindowInsetBottom());
                return i.consumeSystemWindowInsets();
            }
        });
        setContentView(root);

        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);  // the app has its own text size setting
        if ((getApplicationInfo().flags & android.content.pm.ApplicationInfo.FLAG_DEBUGGABLE) != 0) WebView.setWebContentsDebuggingEnabled(true);
        web.addJavascriptInterface(new Bridge(), "PMApp");
        web.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onConsoleMessage(ConsoleMessage m) { Log.i("Patimokkha", m.message() + " @" + m.sourceId() + ":" + m.lineNumber()); return true; }
        });
        web.setWebViewClient(new WebViewClient() {
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) { return site.answer(r); }
            // API 24+ calls the WebResourceRequest version, whose default forwards here
            @Override public boolean shouldOverrideUrlLoading(WebView v, String url) {
                Uri u = Uri.parse(url);
                if (Site.owns(u)) return false;
                if ("https".equals(u.getScheme()) || "http".equals(u.getScheme())) open(new Intent(Intent.ACTION_VIEW, u));
                return true;  // other sites never load inside the app
            }
        });
        if (state == null || web.restoreState(state) == null) web.loadUrl(Site.URL + "index.html");
    }

    @Override protected void onSaveInstanceState(Bundle b) { super.onSaveInstanceState(b); web.saveState(b); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
    @Override protected void onDestroy() { web.destroy(); super.onDestroy(); }

    private boolean open(Intent i) {
        try { startActivity(i); return true; } catch (RuntimeException e) { Log.w("Patimokkha", e); return false; }
    }

    private void failed() { web.evaluateJavascript("window.pmShareFail && pmShareFail()", null); }

    @Override protected void onActivityResult(int req, int result, Intent data) {
        super.onActivityResult(req, result, data);
        if (req != SAVE) return;
        String text = toSave;
        toSave = null;
        if (result != RESULT_OK || data == null || data.getData() == null) return;
        boolean ok = false;
        if (text != null) try {
            OutputStream o = getContentResolver().openOutputStream(data.getData());
            try { o.write(text.getBytes("UTF-8")); ok = true; } finally { o.close(); }
        } catch (Exception e) { Log.w("Patimokkha", e); }
        fileDone(ok);
    }

    private void fileDone(boolean ok) { web.evaluateJavascript("window.pmFileDone && pmFileDone(" + ok + ")", null); }

    private void send(boolean bluetooth) {
        String type = bluetooth ? ShareProvider.ZIP_TYPE : ShareProvider.APK_TYPE;
        Uri u = Uri.parse(ShareProvider.BASE + (bluetooth ? ShareProvider.ZIP : ShareProvider.APK));
        Intent i = new Intent(Intent.ACTION_SEND).setType(type).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        i.setClipData(ClipData.newRawUri("Patimokkha", u));
        if (bluetooth) for (ResolveInfo r : getPackageManager().queryIntentActivities(i, 0)) {
            if (!r.activityInfo.packageName.contains("bluetooth")) continue;
            if (open(new Intent(i).setComponent(new ComponentName(r.activityInfo.packageName, r.activityInfo.name)))) return;
        }
        if (!open(Intent.createChooser(i, getString(R.string.app_name)))) failed();
    }

    /** window.PMApp in the page. */
    private class Bridge {
        @JavascriptInterface public boolean has(String f) { return site.has(f); }

        /** The languages on this phone besides Sinhala, e.g. "en,hi". */
        @JavascriptInterface public String langs() { return site.packs.langs(); }

        /** Downloads a language pack, then calls pmLangDone(lang, ok) in the page. */
        @JavascriptInterface public void addLang(final String l) {
            new Thread() { @Override public void run() {
                boolean done = false;
                try { site.packs.download(l); done = true; } catch (Exception e) { Log.w("Patimokkha", e); }
                final boolean ok = done;
                runOnUiThread(new Runnable() { @Override public void run() { web.evaluateJavascript("window.pmLangDone && pmLangDone('" + l.replaceAll("[^a-z]", "") + "', " + ok + ")", null); } });
            } }.start();
        }

        @JavascriptInterface public void shareText(final String text) {
            runOnUiThread(new Runnable() { @Override public void run() {
                open(Intent.createChooser(new Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text), null));
            } });
        }

        /** Asks where to keep the error reports (phone memory, pen drive ...), writes them there, then calls pmFileDone(ok). */
        @JavascriptInterface public void saveFile(final String name, final String text) {
            runOnUiThread(new Runnable() { @Override public void run() {
                toSave = text;
                Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("text/html").putExtra(Intent.EXTRA_TITLE, name);
                try { startActivityForResult(i, SAVE); } catch (RuntimeException e) { Log.w("Patimokkha", e); toSave = null; fileDone(false); }
            } });
        }

        /** Hands the error reports to another app (Bluetooth, Quick Share ...). */
        @JavascriptInterface public void sendFile(String name, String text) {
            Uri made = null;
            try { made = ShareProvider.report(MainActivity.this, name, text); } catch (Exception e) { Log.w("Patimokkha", e); }
            final Uri u = made;
            runOnUiThread(new Runnable() { @Override public void run() {
                if (u == null) { fileDone(false); return; }
                Intent i = new Intent(Intent.ACTION_SEND).setType(ShareProvider.REPORT_TYPE).putExtra(Intent.EXTRA_STREAM, u).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                i.setClipData(ClipData.newRawUri("Patimokkha", u));
                if (!open(Intent.createChooser(i, null))) fileDone(false);
            } });
        }

        // runs on the WebView's own thread, so building the ZIP does not freeze the screen
        @JavascriptInterface public void shareApp(final boolean bluetooth) {
            boolean ok = true;
            try { ShareProvider.make(MainActivity.this, site.packs, bluetooth); } catch (Exception e) { Log.w("Patimokkha", e); ok = false; }
            final boolean ready = ok;
            runOnUiThread(new Runnable() { @Override public void run() { if (ready) send(bluetooth); else failed(); } });
        }
    }
}
