package web;

/**
 * Hand-made JSON with String methods only (no libraries), used by the web server and the AI helper.
 * It builds flat objects and reads one value out of a flat object such as {"qid":"m6aq3","pick":2}.
 */
public class Json {

    /** Makes text safe inside a JSON string: quotes, backslashes and control characters are escaped. */
    public static String escape(String text) {
        if (text == null) {
            return "";
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (c == '"') {
                out.append("\\\"");
            } else if (c == '\\') {
                out.append("\\\\");
            } else if (c == '\n') {
                out.append("\\n");
            } else if (c == '\r') {
                out.append("\\r");
            } else if (c == '\t') {
                out.append("\\t");
            } else if (c < 32) {
                String hex = Integer.toHexString(c);
                out.append("\\u");
                for (int k = hex.length(); k < 4; k++) {
                    out.append('0');
                }
                out.append(hex);
            } else {
                out.append(c);
            }
        }
        return out.toString();
    }

    /** "key":"value" (escaped). */
    public static String field(String key, String value) {
        return "\"" + key + "\":\"" + escape(value) + "\"";
    }

    /** "key":12 */
    public static String field(String key, int value) {
        return "\"" + key + "\":" + value;
    }

    /** "key":true */
    public static String field(String key, boolean value) {
        return "\"" + key + "\":" + value;
    }

    /** "key":<raw JSON> for a value that is already JSON (an array or object). */
    public static String raw(String key, String json) {
        return "\"" + key + "\":" + json;
    }

    /**
     * Reads the value of key from a flat JSON object. Strings are returned unescaped, numbers and
     * true/false as text. Returns null when the key is missing or the JSON is broken.
     * It walks the object key by key, so a key name inside some other value is never mistaken for a key.
     */
    public static String get(String json, String key) {
        if (json == null) {
            return null;
        }
        // pos is a one-element array so the helper methods can move the reading position forward
        // (Java passes an int by value, but an array by reference).
        int[] pos = {json.indexOf('{') + 1};
        if (pos[0] == 0) {
            return null;
        }
        while (true) {
            skipSpaces(json, pos);
            if (pos[0] >= json.length() || json.charAt(pos[0]) != '"') {
                return null; // end of object, or broken JSON
            }
            String name = readString(json, pos);
            skipSpaces(json, pos);
            if (name == null || pos[0] >= json.length() || json.charAt(pos[0]) != ':') {
                return null;
            }
            pos[0]++;
            skipSpaces(json, pos);
            String value = readValue(json, pos);
            if (value == null) {
                return null;
            }
            if (name.equals(key)) {
                return value;
            }
            skipSpaces(json, pos);
            if (pos[0] < json.length() && json.charAt(pos[0]) == ',') {
                pos[0]++;
            } else {
                return null;
            }
        }
    }

    /** Reads a whole number, or returns the default when it is missing or not a number. */
    public static int getInt(String json, String key, int defaultValue) {
        String value = get(json, key);
        if (value == null) {
            return defaultValue;
        }
        try {
            return Integer.parseInt(value.trim());
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    /** True only when the value is the literal true. */
    public static boolean getBool(String json, String key) {
        return "true".equals(get(json, key));
    }

    /** Reads a string at pos (which is on the opening quote), unescaping it. pos ends after the closing quote. */
    static String readString(String json, int[] pos) {
        StringBuilder out = new StringBuilder();
        int i = pos[0] + 1;
        while (i < json.length()) {
            char c = json.charAt(i);
            if (c == '"') {
                pos[0] = i + 1;
                return out.toString();
            }
            if (c == '\\' && i + 1 < json.length()) {
                char e = json.charAt(i + 1);
                if (e == 'n') {
                    out.append('\n');
                } else if (e == 't') {
                    out.append('\t');
                } else if (e == 'r') {
                    out.append('\r');
                } else if (e == 'b') {
                    out.append('\b');
                } else if (e == 'f') {
                    out.append('\f');
                } else if (e == 'u' && i + 5 < json.length()) {
                    try {
                        out.append((char) Integer.parseInt(json.substring(i + 2, i + 6), 16));
                    } catch (NumberFormatException ex) {
                        return null;
                    }
                    i = i + 4;
                } else {
                    out.append(e); // \" \\ \/
                }
                i = i + 2;
            } else {
                out.append(c);
                i++;
            }
        }
        return null; // no closing quote
    }

    /** Reads any value at pos: a string, or everything up to the next , or } outside brackets and strings. */
    private static String readValue(String json, int[] pos) {
        if (pos[0] >= json.length()) {
            return null;
        }
        if (json.charAt(pos[0]) == '"') {
            return readString(json, pos);
        }
        int start = pos[0];
        int depth = 0;
        boolean inString = false;
        int i = start;
        while (i < json.length()) {
            char c = json.charAt(i);
            if (inString) {
                if (c == '\\') {
                    i++;
                } else if (c == '"') {
                    inString = false;
                }
            } else if (c == '"') {
                inString = true;
            } else if (c == '{' || c == '[') {
                depth++;
            } else if (c == '}' || c == ']') {
                if (depth == 0) {
                    break;
                }
                depth--;
            } else if (c == ',' && depth == 0) {
                break;
            }
            i++;
        }
        pos[0] = i;
        return json.substring(start, i).trim();
    }

    private static void skipSpaces(String json, int[] pos) {
        while (pos[0] < json.length() && Character.isWhitespace(json.charAt(pos[0]))) {
            pos[0]++;
        }
    }
}
