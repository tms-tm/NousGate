package core;

/**
 * Anyone who can log in. Abstract: a real account is either a Student or an Admin,
 * and each one shows its own menu (polymorphism through showMenu).
 */
public abstract class User {
    private String username;
    private String pin;
    private String nickname;

    public User(String username, String pin, String nickname) {
        this.username = username;
        this.pin = pin;
        this.nickname = nickname;
    }

    public String getUsername() {
        return username;
    }

    public String getNickname() {
        return nickname;
    }

    /** True when the typed PIN matches. The PIN itself never leaves this class except to be saved. */
    public boolean checkPin(String typed) {
        return pin.equals(typed);
    }

    /** The PIN as stored in users.txt (no real security is claimed: this is a classroom demo). */
    protected String getPin() {
        return pin;
    }

    /** "S" for a student, "A" for an admin: the first field of the user's line in users.txt. */
    public abstract String roleCode();

    /** Shows this user's own text menu until they log out. */
    public abstract void showMenu(App app, InputReader in);

    /** The user's line in users.txt. */
    public abstract String toFileLine();
}
