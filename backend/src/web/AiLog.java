package web;

import core.TextFile;
import java.time.LocalDateTime;

/**
 * ai_log.txt: every reply shown to a student, one line each: time|feature|reference|reply.
 * Fallbacks are logged too, starting with FALLBACK and the reason. No username, nickname or PIN is written.
 */
public class AiLog {
    private String path;

    public AiLog(String path) {
        this.path = path;
    }

    /** Adds one line. feature is EXPLAIN or TUTOR; ref is the question id or the topic. */
    public synchronized void write(String feature, String ref, String text) {
        TextFile.appendLine(path, LocalDateTime.now().withNano(0) + "|" + feature + "|" + TextFile.clean(ref) + "|" + TextFile.clean(text));
    }
}
