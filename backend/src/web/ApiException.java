package web;

/**
 * Thrown inside ApiHandler for a request that cannot be served: bad input (400), not logged in (401),
 * not allowed (403), unknown endpoint (404) or wrong method (405). ApiHandler turns it into a JSON error.
 */
public class ApiException extends Exception {
    private int status;

    public ApiException(int status, String message) {
        super(message);
        this.status = status;
    }

    public int getStatus() {
        return status;
    }
}
