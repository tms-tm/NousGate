package web;

import core.Config;
import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.nio.charset.StandardCharsets;

/**
 * The only way the program talks to the AI. ask(prompt) sends one chat message to the ILMU API
 * with HttpURLConnection, builds the JSON request and reads the JSON reply with String methods,
 * and throws AIServiceException for any problem so the caller can show its fallback.
 * The key comes from config.txt and never appears in a message or the log.
 */
public class AIHelper {
    private String apiKey;
    private String apiUrl;
    private String model;

    public AIHelper(Config config) {
        apiKey = config.get("API_KEY", "");
        apiUrl = config.get("API_URL", "https://api.ilmu.ai/v1/chat/completions");
        model = config.get("MODEL", "ilmu-glm-5.3");
    }

    /** True when config.txt holds a key. */
    public boolean isConfigured() {
        return apiKey.length() > 0;
    }

    /**
     * Sends the prompt and returns the AI's reply text.
     * Timeouts: 5 s to connect, 20 s to answer.
     */
    public String ask(String prompt) throws AIServiceException {
        if (!isConfigured()) {
            throw new AIServiceException("No API_KEY in config.txt.");
        }
        HttpURLConnection conn = null;
        try {
            conn = (HttpURLConnection) URI.create(apiUrl).toURL().openConnection();
            conn.setRequestMethod("POST");
            conn.setConnectTimeout(5000);
            conn.setReadTimeout(20000);
            conn.setDoOutput(true);
            conn.setRequestProperty("Content-Type", "application/json; charset=UTF-8");
            conn.setRequestProperty("Authorization", "Bearer " + apiKey);

            // max_tokens is generous because the model may think before it writes; the prompt asks for 80 words.
            String request = "{" + Json.field("model", model) + ","
                    + "\"messages\":[{" + Json.field("role", "user") + "," + Json.field("content", prompt) + "}],"
                    + "\"temperature\":0.3,\"max_tokens\":1200}";
            byte[] bytes = request.getBytes(StandardCharsets.UTF_8);
            OutputStream out = conn.getOutputStream();
            try {
                out.write(bytes);
            } finally {
                out.close();
            }

            int status = conn.getResponseCode();
            if (status != 200) {
                // the error body is never read: it could repeat the key
                throw new AIServiceException("The AI service answered with HTTP status " + status + ".");
            }
            StringBuilder body = new StringBuilder();
            BufferedReader in = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8));
            try {
                String line = in.readLine();
                while (line != null) {
                    body.append(line).append('\n');
                    line = in.readLine();
                }
            } finally {
                in.close();
            }
            return replyText(body.toString());
        } catch (AIServiceException e) {
            throw e;
        } catch (Exception e) {
            // only the error's type: some messages (a bad header, for one) would quote the key
            throw new AIServiceException("Could not reach the AI service (" + e.getClass().getSimpleName() + ").");
        } finally {
            if (conn != null) {
                conn.disconnect();
            }
        }
    }

    /**
     * Pulls the reply out of {"choices":[{"message":{"content":"..."},"finish_reason":"stop"}]}.
     * A reply that was cut off (finish_reason "length") or is empty counts as a failure.
     */
    public static String replyText(String json) throws AIServiceException {
        int choices = json.indexOf("\"choices\"");
        int key = choices < 0 ? -1 : json.indexOf("\"content\"", choices);
        if (key < 0) {
            throw new AIServiceException("The AI reply had no text.");
        }
        int[] pos = {json.indexOf(':', key) + 1};
        while (pos[0] < json.length() && Character.isWhitespace(json.charAt(pos[0]))) {
            pos[0]++;
        }
        if (pos[0] >= json.length() || json.charAt(pos[0]) != '"') {
            throw new AIServiceException("The AI reply had no text.");
        }
        String text = Json.readString(json, pos);
        if (json.indexOf("\"finish_reason\":\"length\"", choices) > -1 || json.indexOf("\"finish_reason\": \"length\"", choices) > -1) {
            throw new AIServiceException("The AI reply was cut off before it ended.");
        }
        if (text == null || text.trim().length() == 0) {
            throw new AIServiceException("The AI reply was empty.");
        }
        return text.trim();
    }

    /**
     * Cleans a reply for a speech bubble: removes markdown marks and line breaks, and if it runs past
     * maxWords, cuts it after the last full sentence that fits.
     */
    public static String tidy(String text, int maxWords) {
        String s = text.replace("**", "").replace("__", "").replace("`", "").replace("#", "");
        s = s.replace("\r", " ").replace("\n", " ").replace("\t", " ");
        while (s.indexOf("  ") > -1) {
            s = s.replace("  ", " ");
        }
        s = s.trim();
        if (s.startsWith("- ") || s.startsWith("* ")) {
            s = s.substring(2);
        }
        String[] words = s.split(" ");
        if (words.length <= maxWords) {
            return s;
        }
        StringBuilder cut = new StringBuilder();
        int lastSentenceEnd = -1;
        for (int i = 0; i < maxWords; i++) {
            if (i > 0) {
                cut.append(' ');
            }
            cut.append(words[i]);
            char last = words[i].charAt(words[i].length() - 1);
            if (last == '.' || last == '!' || last == '?') {
                lastSentenceEnd = cut.length();
            }
        }
        if (lastSentenceEnd > 0) {
            return cut.substring(0, lastSentenceEnd);
        }
        return cut.toString() + "...";
    }
}
