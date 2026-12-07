package web;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import com.sun.net.httpserver.HttpServer;
import core.App;
import core.Config;
import java.io.File;
import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.InetSocketAddress;

/**
 * The website's server (the JDK's built-in HttpServer). It serves the existing study site unchanged
 * and sends every /api/ request to ApiHandler, which calls the same services as the text menu.
 * It only serves website file types, and never anything under backend/, so config.txt (the AI key)
 * and the data files can never be downloaded.
 */
public class WebServer implements HttpHandler {
    private static final String[] BLOCKED = {"/backend", "/.git", "/.claude", "/docs", "/tools"};
    private static final String[] TYPES = {
        "html", "text/html; charset=utf-8",
        "css", "text/css; charset=utf-8",
        "js", "text/javascript; charset=utf-8",
        "svg", "image/svg+xml",
        "png", "image/png",
        "jpg", "image/jpeg",
        "ico", "image/x-icon",
        "woff2", "font/woff2"
    };

    private HttpServer server;
    private String siteRoot;

    /** Starts the server. Throws IOException when the port is already in use. */
    public WebServer(App app, String siteDir, String host, int port) throws IOException {
        siteRoot = new File(siteDir).getCanonicalPath();
        server = HttpServer.create(new InetSocketAddress(host, port), 0);
        server.createContext("/api/", new ApiHandler(app));
        server.createContext("/", this);
        server.start();
    }

    /**
     * Starts the server from config.txt settings. Returns null (and the text menu still works)
     * if it cannot start, for example because another program uses the port.
     */
    public static WebServer start(App app, Config config) {
        String host = config.get("HOST", "127.0.0.1");
        int port = config.getInt("PORT", 8081);
        if (port < 1 || port > 65535) {
            System.out.println("PORT in config.txt must be 1 to 65535; using 8081.");
            port = 8081;
        }
        String site = config.get("SITE_DIR", "..");
        try {
            WebServer web = new WebServer(app, site, host, port);
            String shown = host.equals("0.0.0.0") ? "localhost" : host;
            System.out.println("Website: http://" + shown + ":" + port + "/  (keep this window open)");
            return web;
        } catch (IOException e) {
            System.out.println("The website could not start on port " + port + " (" + e.getMessage()
                    + "). Change PORT in config.txt. The text menu still works.");
            return null;
        }
    }

    public void stop() {
        server.stop(0);
    }

    /** Sends one static file of the website, or a 404. */
    @Override
    public void handle(HttpExchange ex) throws IOException {
        try {
            String method = ex.getRequestMethod();
            if (!method.equals("GET") && !method.equals("HEAD")) {
                sendText(ex, 405, "Only GET is allowed here.");
                return;
            }
            String path = ex.getRequestURI().getPath();
            if (path.endsWith("/")) {
                path = path + "index.html";
            }
            File file = allowedFile(path);
            if (file == null) {
                sendText(ex, 404, "Not found: " + path);
                return;
            }
            byte[] bytes;
            InputStream in = new FileInputStream(file);
            try {
                bytes = in.readAllBytes();
            } finally {
                in.close();
            }
            ex.getResponseHeaders().set("Content-Type", typeOf(path));
            ex.getResponseHeaders().set("Cache-Control", "no-cache");
            ex.getResponseHeaders().set("X-Content-Type-Options", "nosniff");
            if (method.equals("HEAD")) {
                ex.sendResponseHeaders(200, -1);
            } else {
                ex.sendResponseHeaders(200, bytes.length);
                OutputStream out = ex.getResponseBody();
                out.write(bytes);
                out.close();
            }
        } finally {
            ex.close();
        }
    }

    /**
     * The file for a request path, or null when it must not be served: unknown file types,
     * hidden or blocked folders, "..", or anything that would land outside the site folder.
     */
    private File allowedFile(String path) throws IOException {
        if (path.indexOf("..") > -1 || path.indexOf('\\') > -1 || path.indexOf('\0') > -1 || path.indexOf("/.") > -1) {
            return null;
        }
        String lower = path.toLowerCase();
        for (int i = 0; i < BLOCKED.length; i++) {
            if (lower.equals(BLOCKED[i]) || lower.startsWith(BLOCKED[i] + "/")) {
                return null;
            }
        }
        if (typeOf(path) == null) {
            return null;
        }
        File file = new File(siteRoot, path.substring(1));
        String real = file.getCanonicalPath();
        if (!real.startsWith(siteRoot + File.separator) || !file.isFile()) {
            return null;
        }
        return file;
    }

    /** The Content-Type for a file name, or null for types the site does not serve. */
    private static String typeOf(String path) {
        int dot = path.lastIndexOf('.');
        if (dot < 0) {
            return null;
        }
        String ext = path.substring(dot + 1).toLowerCase();
        for (int i = 0; i < TYPES.length; i = i + 2) {
            if (TYPES[i].equals(ext)) {
                return TYPES[i + 1];
            }
        }
        return null;
    }

    private static void sendText(HttpExchange ex, int status, String text) throws IOException {
        byte[] bytes = text.getBytes("UTF-8");
        ex.getResponseHeaders().set("Content-Type", "text/plain; charset=utf-8");
        ex.sendResponseHeaders(status, bytes.length);
        OutputStream out = ex.getResponseBody();
        out.write(bytes);
        out.close();
    }
}
