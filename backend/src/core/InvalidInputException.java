package core;

/** Thrown when a username, PIN or other typed value breaks a rule (for example a PIN that is not 4 digits). */
public class InvalidInputException extends Exception {
    public InvalidInputException(String message) {
        super(message);
    }
}
