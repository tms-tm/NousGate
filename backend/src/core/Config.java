package core;

/**
 * Settings from config.txt, one KEY=value per line.
 * config.txt holds the AI key, so it is never committed; config.example.txt shows the keys.
 */
public class Config {
    private String[] keys = new String[20];
    private String[] values = new String[20];
    private int count = 0;

    /** Loads the file. A missing file is fine: every setting has a default. */
    public Config(String path) {
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            int eq = lines[i].indexOf('=');
            if (eq > 0 && count < keys.length) {
                keys[count] = lines[i].substring(0, eq).trim();
                values[count] = lines[i].substring(eq + 1).trim();
                count++;
            }
        }
    }

    /** Returns the value for key, or the default when the key is missing or empty. */
    public String get(String key, String defaultValue) {
        for (int i = 0; i < count; i++) {
            if (keys[i].equals(key) && values[i].length() > 0) {
                return values[i];
            }
        }
        return defaultValue;
    }

    /** Returns a whole-number setting, or the default when it is missing or not a number. */
    public int getInt(String key, int defaultValue) {
        try {
            return Integer.parseInt(get(key, "" + defaultValue));
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }
}
