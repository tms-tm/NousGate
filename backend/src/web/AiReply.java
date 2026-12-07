package web;

/** What an AI feature shows the student: the text, and whether it came from the AI or from the fallback. */
public class AiReply {
    private String text;
    private boolean fromAi;

    public AiReply(String text, boolean fromAi) {
        this.text = text;
        this.fromAi = fromAi;
    }

    public String getText() {
        return text;
    }

    public boolean isFromAi() {
        return fromAi;
    }

    /** "ai" or "fallback", as the website expects. */
    public String source() {
        return fromAi ? "ai" : "fallback";
    }
}
