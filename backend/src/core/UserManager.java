package core;

import java.security.SecureRandom;

/**
 * Every account, kept in a plain User[] array with a counter.
 * Handles login and registration and saves users.txt after every change.
 */
public class UserManager {
    private User[] users = new User[16];
    private int count = 0;
    private String path;
    private int startCoins;

    // Website sessions: tokens[i] belongs to sessionUsers[i]. Kept in memory only, so a restart logs everyone out.
    private String[] tokens = new String[16];
    private User[] sessionUsers = new User[16];
    private int sessions = 0;
    private SecureRandom random = new SecureRandom();

    /** Loads users.txt. Bad lines are skipped with a message, so one typo cannot stop the program. */
    public UserManager(String path, int startCoins) {
        this.path = path;
        this.startCoins = startCoins;
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            User u = parse(lines[i]);
            if (u == null || find(u.getUsername()) != null) {
                System.out.println("Skipped a bad or repeated line in " + path + ": " + lines[i]);
            } else {
                add(u);
            }
        }
    }

    /** Turns one line of users.txt into a Student or an Admin, or null if the line is broken. */
    private User parse(String line) {
        String[] f = TextFile.split(line);
        if (f.length < 9) {
            return null;
        }
        try {
            if (f[0].equals("A")) {
                return new Admin(f[1], f[2], f[3]);
            }
            if (f[0].equals("S")) {
                int coins = Integer.parseInt(f[4]);
                int xp = Integer.parseInt(f[5]);
                int hintLevel = Integer.parseInt(f[6]);
                int boostLeft = Integer.parseInt(f[7]);
                int streak = Integer.parseInt(f[8]);
                if (coins < 0 || xp < 0 || hintLevel < 1 || hintLevel > 3 || boostLeft < 0 || streak < 0) {
                    return null;
                }
                Student s = new Student(f[1], f[2], f[3], coins, xp, hintLevel, boostLeft, streak);
                // the 10th field, best streak, was added later: older 9-field lines still load
                if (f.length >= 10) {
                    s.setBestStreak(Integer.parseInt(f[9]));
                }
                return s;
            }
        } catch (NumberFormatException e) {
            return null;
        }
        return null;
    }

    /** Adds a user to the array, growing it when full. */
    private void add(User u) {
        if (count == users.length) {
            User[] bigger = new User[users.length * 2];
            for (int i = 0; i < count; i++) {
                bigger[i] = users[i];
            }
            users = bigger;
        }
        users[count] = u;
        count++;
    }

    /** Finds a user by username (not case sensitive), or null. */
    public synchronized User find(String username) {
        for (int i = 0; i < count; i++) {
            if (users[i].getUsername().equalsIgnoreCase(username)) {
                return users[i];
            }
        }
        return null;
    }

    /** Returns the user when the username and PIN match. */
    public synchronized User login(String username, String pin) throws LoginFailedException {
        User u = find(username);
        if (u == null || !u.checkPin(pin)) {
            throw new LoginFailedException("That username and PIN do not match. Check them and try again.");
        }
        return u;
    }

    /**
     * Creates a student account with the starting coins.
     * Usernames and nicknames are 3 to 12 letters or digits and must be unique; PINs are 4 digits.
     */
    public synchronized Student register(String username, String pin, String nickname)
            throws InvalidInputException, InvalidNicknameException {
        if (!isLettersOrDigits(username, 3, 12)) {
            throw new InvalidInputException("A username is 3 to 12 letters or digits.");
        }
        if (find(username) != null) {
            throw new InvalidInputException("That username is taken. Pick another one.");
        }
        if (pin.length() != 4 || !isDigits(pin)) {
            throw new InvalidInputException("A PIN is exactly 4 digits.");
        }
        if (!isLettersOrDigits(nickname, 3, 12)) {
            throw new InvalidNicknameException("A nickname is 3 to 12 letters or digits, with no spaces.");
        }
        for (int i = 0; i < count; i++) {
            if (users[i].getNickname().equalsIgnoreCase(nickname)) {
                throw new InvalidNicknameException("Another student already uses that nickname. Pick another one.");
            }
        }
        Student s = new Student(username, pin, nickname, startCoins, 0, 1, 0, 0);
        add(s);
        save();
        return s;
    }

    /** Leaderboard reset for a new class: every student's XP and streak go back to 0. Coins and items stay. */
    public synchronized void resetXp() {
        for (int i = 0; i < count; i++) {
            if (users[i] instanceof Student) {
                ((Student) users[i]).resetXp();
            }
        }
        save();
    }

    /** Returns every student in a new array (admins left out). */
    public synchronized Student[] students() {
        int n = 0;
        for (int i = 0; i < count; i++) {
            if (users[i] instanceof Student) {
                n++;
            }
        }
        Student[] list = new Student[n];
        int k = 0;
        for (int i = 0; i < count; i++) {
            if (users[i] instanceof Student) {
                list[k] = (Student) users[i];
                k++;
            }
        }
        return list;
    }

    /** Starts a website session and returns its token: 32 random hex characters the browser sends back with each request. */
    public synchronized String startSession(User u) {
        StringBuilder token = new StringBuilder();
        for (int i = 0; i < 32; i++) {
            token.append("0123456789abcdef".charAt(random.nextInt(16)));
        }
        if (sessions == tokens.length) {
            String[] moreTokens = new String[tokens.length * 2];
            User[] moreUsers = new User[tokens.length * 2];
            for (int i = 0; i < sessions; i++) {
                moreTokens[i] = tokens[i];
                moreUsers[i] = sessionUsers[i];
            }
            tokens = moreTokens;
            sessionUsers = moreUsers;
        }
        tokens[sessions] = token.toString();
        sessionUsers[sessions] = u;
        sessions++;
        return token.toString();
    }

    /** The user who owns a session token, or null when the token is unknown or missing. */
    public synchronized User findSession(String token) {
        if (token == null) {
            return null;
        }
        for (int i = 0; i < sessions; i++) {
            if (tokens[i].equals(token)) {
                return sessionUsers[i];
            }
        }
        return null;
    }

    /** Ends a session (log out) by moving the last session into its place. */
    public synchronized void endSession(String token) {
        for (int i = 0; i < sessions; i++) {
            if (tokens[i].equals(token)) {
                tokens[i] = tokens[sessions - 1];
                sessionUsers[i] = sessionUsers[sessions - 1];
                tokens[sessions - 1] = null;
                sessionUsers[sessions - 1] = null;
                sessions--;
                return;
            }
        }
    }

    /** Rewrites users.txt from the array. */
    public synchronized void save() {
        String[] lines = new String[count];
        for (int i = 0; i < count; i++) {
            lines[i] = users[i].toFileLine();
        }
        TextFile.writeLines(path, lines, count);
    }

    /** True when text is min to max characters, each an English letter or a digit. */
    public static boolean isLettersOrDigits(String text, int min, int max) {
        if (text == null || text.length() < min || text.length() > max) {
            return false;
        }
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            boolean ok = (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z') || (c >= '0' && c <= '9');
            if (!ok) {
                return false;
            }
        }
        return true;
    }

    /** True when every character is a digit. */
    private static boolean isDigits(String text) {
        for (int i = 0; i < text.length(); i++) {
            if (text.charAt(i) < '0' || text.charAt(i) > '9') {
                return false;
            }
        }
        return true;
    }
}
