package web;

/**
 * Thrown by AIHelper when the AI cannot answer: no key in config.txt, no internet, a timeout,
 * an error status, or an empty or cut-off reply. Callers catch it and show their fallback text.
 */
public class AIServiceException extends Exception {
    public AIServiceException(String message) {
        super(message);
    }
}
