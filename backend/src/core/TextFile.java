package core;

import java.io.BufferedReader;
import java.io.File;
import java.io.FileReader;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.nio.charset.StandardCharsets;

/**
 * Reads and writes the program's text files. Every data file goes through this class,
 * so all file I/O (BufferedReader, FileReader, PrintWriter, FileWriter) lives in one place.
 * Files are UTF-8. Lines are split on "|".
 */
public class TextFile {

    /**
     * Reads every line of a file into an array that is exactly the right size.
     * Blank lines and lines starting with # (comments) are skipped.
     * A missing file gives an empty array, so a first run starts with no data instead of crashing.
     */
    public static String[] readLines(String path) {
        File file = new File(path);
        if (!file.exists()) {
            return new String[0];
        }
        String[] lines = new String[64];
        int count = 0;
        try {
            BufferedReader in = new BufferedReader(new FileReader(file, StandardCharsets.UTF_8));
            try {
                String line = in.readLine();
                while (line != null) {
                    line = line.trim();
                    if (line.length() > 0 && !line.startsWith("#")) {
                        if (count == lines.length) {
                            lines = grow(lines);
                        }
                        lines[count] = line;
                        count++;
                    }
                    line = in.readLine();
                }
            } finally {
                in.close();
            }
        } catch (IOException e) {
            System.out.println("Could not read " + path + ": " + e.getMessage());
        }
        String[] exact = new String[count];
        for (int i = 0; i < count; i++) {
            exact[i] = lines[i];
        }
        return exact;
    }

    /**
     * Replaces a whole file with the first count lines of the array.
     * It writes a temporary file first and swaps it in, so a crash halfway never leaves a half-written data file.
     */
    public static void writeLines(String path, String[] lines, int count) {
        File file = new File(path);
        File parent = file.getParentFile();
        if (parent != null) {
            parent.mkdirs();
        }
        File temp = new File(path + ".tmp");
        try {
            PrintWriter out = new PrintWriter(new FileWriter(temp, StandardCharsets.UTF_8));
            try {
                for (int i = 0; i < count; i++) {
                    out.println(lines[i]);
                }
            } finally {
                out.close();
            }
            if (file.exists() && !file.delete()) {
                System.out.println("Could not replace " + path + "; the new data is in " + temp.getPath());
                return;
            }
            if (!temp.renameTo(file)) {
                System.out.println("Could not rename " + temp.getPath() + " to " + path);
            }
        } catch (IOException e) {
            System.out.println("Could not write " + path + ": " + e.getMessage());
        }
    }

    /** Adds one line to the end of a file (used for logs such as attempts and transactions). */
    public static void appendLine(String path, String line) {
        File file = new File(path);
        File parent = file.getParentFile();
        if (parent != null) {
            parent.mkdirs();
        }
        try {
            PrintWriter out = new PrintWriter(new FileWriter(file, StandardCharsets.UTF_8, true));
            try {
                out.println(line);
            } finally {
                out.close();
            }
        } catch (IOException e) {
            System.out.println("Could not write " + path + ": " + e.getMessage());
        }
    }

    /** Splits one data line on "|". Empty fields are kept, so "a||b" gives three fields. */
    public static String[] split(String line) {
        return line.split("\\|", -1);
    }

    /** Makes text safe to store in one field: no "|" and no line breaks. */
    public static String clean(String text) {
        if (text == null) {
            return "";
        }
        return text.replace("|", "/").replace("\r", " ").replace("\n", " ").trim();
    }

    /** Returns a new array twice as long with the same contents (our own replacement for a growing list). */
    private static String[] grow(String[] old) {
        String[] bigger = new String[old.length * 2];
        for (int i = 0; i < old.length; i++) {
            bigger[i] = old[i];
        }
        return bigger;
    }
}
