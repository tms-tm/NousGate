package core;

/** Thrown when a nickname is not 3 to 12 letters or digits, or another student already uses it. */
public class InvalidNicknameException extends Exception {
    public InvalidNicknameException(String message) {
        super(message);
    }
}
