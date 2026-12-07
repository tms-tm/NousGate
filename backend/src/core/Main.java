package core;

import java.util.Scanner;
import web.WebServer;

/**
 * Starts NousGate: loads the data, starts the website server, then runs the text menu.
 * Run it from the backend folder so the data/ folder is found.
 */
public class Main {

    public static void main(String[] args) {
        Config config = new Config("config.txt");
        App app = new App("data", config);
        System.out.println("NousGate: WIX1003 Chapter 6 revision (combinational and sequential circuits)");
        System.out.println(app.getQuestions().count() + " questions loaded.");
        // The website and this menu share the same App, so both use the same rules and data.
        WebServer web = WebServer.start(app, config);

        InputReader in = new InputReader(new Scanner(System.in));
        while (true) {
            System.out.println();
            System.out.println("=== Welcome ===");
            System.out.println("1. Log in");
            System.out.println("2. Register as a student");
            System.out.println("0. Exit");
            int choice = in.readInt("Choose: ", 0, 2);
            if (choice == 0) {
                if (web != null) {
                    web.stop();
                }
                System.out.println("Goodbye.");
                return;
            }
            User user = choice == 1 ? logIn(app, in) : register(app, in);
            if (user != null) {
                user.showMenu(app, in); // polymorphism: a Student and an Admin show different menus
            }
        }
    }

    /** Asks for a username and PIN. Returns null (back to the welcome menu) when they do not match. */
    private static User logIn(App app, InputReader in) {
        String username = in.readText("Username: ", 1, 30);
        String pin = in.readText("PIN: ", 1, 10);
        try {
            return app.getUsers().login(username, pin);
        } catch (LoginFailedException e) {
            System.out.println(e.getMessage());
            return null;
        }
    }

    /** Creates a student account. Every rule is checked in UserManager, so the website gets the same rules. */
    private static User register(App app, InputReader in) {
        String username = in.readText("Choose a username (3 to 12 letters or digits): ", 1, 30);
        String pin = in.readText("Choose a 4-digit PIN: ", 1, 10);
        String nickname = in.readText("Choose a nickname for the leaderboard (3 to 12 letters or digits): ", 1, 30);
        try {
            Student s = app.getUsers().register(username, pin, nickname);
            System.out.println("Welcome, " + s.getNickname() + ". You start with " + s.getCoins() + " coins.");
            return s;
        } catch (InvalidInputException e) {
            System.out.println(e.getMessage());
        } catch (InvalidNicknameException e) {
            System.out.println(e.getMessage());
        }
        return null;
    }
}
