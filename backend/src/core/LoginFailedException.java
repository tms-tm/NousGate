package core;

/** Thrown when the username does not exist or the PIN does not match. */
public class LoginFailedException extends Exception {
    public LoginFailedException(String message) {
        super(message);
    }
}
