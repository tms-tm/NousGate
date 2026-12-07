package quiz;

/** Thrown when a question id is not in the bank (for example when the admin edits or deletes one). */
public class QuestionNotFoundException extends Exception {
    public QuestionNotFoundException(String message) {
        super(message);
    }
}
