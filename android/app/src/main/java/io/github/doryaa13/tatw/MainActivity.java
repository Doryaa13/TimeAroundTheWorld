package io.github.doryaa13.tatw;

import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.Context;
import android.os.Bundle;
import android.webkit.JavascriptInterface;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.file.Files;

/**
 * Full-screen calculator. The page itself (index.html) lives on GitHub Pages, so changes to it
 * reach the phone without reinstalling the app. Every successful download is saved locally and
 * used when the phone is offline; the copy bundled in the APK is the last resort.
 */
public class MainActivity extends Activity {

    static final String PAGE_URL = "https://doryaa13.github.io/TimeAroundTheWorld/";
    private static final String CACHE_FILE = "index.html";

    private WebView web;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().setStatusBarColor(0xFF1A1A2E);
        getWindow().setNavigationBarColor(0xFF0F3460);

        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        web.setBackgroundColor(0xFF1A1A2E);
        web.addJavascriptInterface(new Bridge(getApplicationContext()), "AndroidWidget");
        web.setWebViewClient(new PageClient());
        setContentView(web);

        if (savedInstanceState != null) web.restoreState(savedInstanceState);
        else web.loadUrl(PAGE_URL);
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    protected void onStop() {
        super.onStop();
        ClockWidget.refreshAll(this);
    }

    /** Called from index.html (syncWidget) whenever the saved cities change. */
    static class Bridge {
        private final Context ctx;
        Bridge(Context ctx) { this.ctx = ctx; }

        @JavascriptInterface
        public void setCities(String json) {
            WidgetService.saveCities(ctx, json);
            ClockWidget.refreshAll(ctx);
        }
    }

    private class PageClient extends WebViewClient {
        @Override
        public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
            String url = req.getUrl().toString();
            if (!url.equals(PAGE_URL) && !url.equals(PAGE_URL + "index.html")) return null;

            byte[] html = download(url);
            File cached = new File(getFilesDir(), CACHE_FILE);
            if (html != null) {
                try (FileOutputStream out = new FileOutputStream(cached)) { out.write(html); }
                catch (IOException ignored) { }
            } else {
                html = readCached(cached);
            }
            if (html == null) return null;
            return new WebResourceResponse("text/html", "utf-8", new ByteArrayInputStream(html));
        }

        @Override
        public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
            return false;
        }
    }

    private static byte[] download(String url) {
        HttpURLConnection c = null;
        try {
            c = (HttpURLConnection) new URL(url).openConnection();
            c.setConnectTimeout(4000);
            c.setReadTimeout(6000);
            c.setUseCaches(false);
            c.setRequestProperty("Cache-Control", "no-cache");
            if (c.getResponseCode() != 200) return null;
            try (InputStream in = c.getInputStream()) { return readAll(in); }
        } catch (IOException e) {
            return null;
        } finally {
            if (c != null) c.disconnect();
        }
    }

    private byte[] readCached(File cached) {
        try {
            if (cached.exists()) return Files.readAllBytes(cached.toPath());
            try (InputStream in = getAssets().open("index.html")) { return readAll(in); }
        } catch (IOException e) {
            return null;
        }
    }

    private static byte[] readAll(InputStream in) throws IOException {
        ByteArrayOutputStream buf = new ByteArrayOutputStream();
        byte[] chunk = new byte[16384];
        int n;
        while ((n = in.read(chunk)) > 0) buf.write(chunk, 0, n);
        return buf.toByteArray();
    }
}
