package core;

import java.util.Scanner;

/**
 * Every keyboard read in the text menu goes through this class.
 * Each method keeps asking until the input is valid, so bad input never crashes the program.
 */
public class InputReader {
    private Scanner scanner;

    public InputReader(Scanner scanner) {
        this.scanner = scanner;
    }

    /** Reads one line (trimmed). If the input has ended, the program closes politely. */
    public String readLine(String prompt) {
        System.out.print(prompt);
        if (!scanner.hasNextLine()) {
            System.out.println();
            System.out.println("Input ended. Goodbye.");
            System.exit(0);
        }
        return scanner.nextLine().trim();
    }

    /** Reads text of min to max characters. */
    public String readText(String prompt, int min, int max) {
        while (true) {
            String text = readLine(prompt);
            if (text.length() >= min && text.length() <= max) {
                return text;
            }
            System.out.println("Please type " + min + " to " + max + " characters.");
        }
    }

    /** Reads a whole number from min to max. Letters or numbers out of range are asked again. */
    public int readInt(String prompt, int min, int max) {
        while (true) {
            String text = readLine(prompt);
            try {
                int value = Integer.parseInt(text);
                if (value >= min && value <= max) {
                    return value;
                }
            } catch (NumberFormatException e) {
                // not a number: fall through to the message below
            }
            System.out.println("Please type a number from " + min + " to " + max + ".");
        }
    }

    /** Reads one of the allowed letters (case does not matter) and returns it in upper case. */
    public char readChoice(String prompt, String allowed) {
        while (true) {
            String text = readLine(prompt).toUpperCase();
            if (text.length() == 1 && allowed.indexOf(text.charAt(0)) > -1) {
                return text.charAt(0);
            }
            System.out.println("Please type one of: " + allowed);
        }
    }

    /** Asks a yes or no question. */
    public boolean confirm(String prompt) {
        return readChoice(prompt + " (Y/N): ", "YN") == 'Y';
    }
}
