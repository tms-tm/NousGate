package core;

import game.ShopItem;
import quiz.Question;
import quiz.QuestionBank;
import quiz.QuestionNotFoundException;

/**
 * The lecturer's account. Overrides showMenu with the admin menu:
 * manage questions and look after the shop.
 */
public class Admin extends User {

    public Admin(String username, String pin, String nickname) {
        super(username, pin, nickname);
    }

    @Override
    public String roleCode() {
        return "A";
    }

    @Override
    public String toFileLine() {
        return "A|" + getUsername() + "|" + getPin() + "|" + getNickname() + "|0|0|0|0|0";
    }

    /** The admin menu. Each choice calls a service, so the same rules apply as on the website. */
    @Override
    public void showMenu(App app, InputReader in) {
        while (true) {
            System.out.println();
            System.out.println("=== Admin menu (" + getNickname() + ") ===");
            System.out.println("1. List questions");
            System.out.println("2. Add a question");
            System.out.println("3. Edit a question");
            System.out.println("4. Delete a question");
            System.out.println("5. Manage shop items");
            System.out.println("6. Grant coins to a student");
            System.out.println("7. Class results report");
            System.out.println("8. Leaderboard report");
            System.out.println("9. Reset the leaderboard");
            System.out.println("0. Log out");
            int choice = in.readInt("Choose: ", 0, 9);
            switch (choice) {
                case 1:
                    listQuestions(app.getQuestions(), in);
                    break;
                case 2:
                    addQuestion(app.getQuestions(), in);
                    break;
                case 3:
                    editQuestion(app.getQuestions(), in);
                    break;
                case 4:
                    deleteQuestion(app.getQuestions(), in);
                    break;
                case 5:
                    manageShop(app, in);
                    break;
                case 6:
                    grantCoins(app, in);
                    break;
                case 7:
                    print(app.getReports().classResults(app.getUsers().students()), "class_results_report.txt");
                    break;
                case 8:
                    print(app.getReports().leaderboard(app.getUsers().students()), "leaderboard_report.txt");
                    break;
                case 9:
                    resetLeaderboard(app, in);
                    break;
                default:
                    return;
            }
        }
    }

    /** Lists the questions of one module, optionally of one topic. */
    private void listQuestions(QuestionBank bank, InputReader in) {
        String module = Menus.pickModule(in, false);
        String topic = Menus.pickTopic(bank, module, in);
        Question[] list = bank.filter(module, topic);
        System.out.println();
        for (int i = 0; i < list.length; i++) {
            String text = Question.plain(list[i].getText());
            if (text.length() > 60) {
                text = text.substring(0, 57) + "...";
            }
            System.out.println(list[i].getId() + "  [" + list[i].getDifficulty() + "]  " + text);
        }
        System.out.println(list.length + " question(s).");
    }

    /** Asks for every field of a new question, then adds it with the next free id. */
    private void addQuestion(QuestionBank bank, InputReader in) {
        String module = Menus.pickModule(in, false);
        String topic = Menus.pickTopic(bank, module, in);
        if (topic.length() == 0) {
            topic = TextFile.clean(in.readText("New topic name: ", 3, 40));
        }
        String difficulty = Menus.pickDifficulty(in);
        String text = TextFile.clean(in.readText("Question: ", 5, 300));
        String[] options = new String[4];
        String[] why = new String[4];
        for (int i = 0; i < 4; i++) {
            options[i] = TextFile.clean(in.readText("Option " + "ABCD".charAt(i) + ": ", 1, 150));
        }
        int answer = "ABCD".indexOf(in.readChoice("Correct option (A-D): ", "ABCD"));
        for (int i = 0; i < 4; i++) {
            String label = i == answer ? "Why option " + "ABCD".charAt(i) + " is right: " : "Why option " + "ABCD".charAt(i) + " is tempting but wrong: ";
            why[i] = TextFile.clean(in.readText(label, 3, 300));
        }
        String hint = TextFile.clean(in.readText("Hint: ", 3, 200));
        String explain = TextFile.clean(in.readText("Explanation: ", 3, 400));
        String id = bank.nextId(module);
        bank.add(new Question(id, module, topic, difficulty, answer, text, options, hint, explain, why));
        System.out.println("Added " + id + ".");
    }

    /** Changes one field of an existing question. */
    private void editQuestion(QuestionBank bank, InputReader in) {
        String id = in.readText("Question id (for example m6aq3): ", 2, 20);
        try {
            Question q = bank.get(id);
            Menus.printQuestion(q, false);
            System.out.println("1. Question text  2. An option  3. Correct option  4. Hint  5. Explanation  6. Difficulty  0. Cancel");
            int field = in.readInt("Change which field? ", 0, 6);
            if (field == 0) {
                return;
            }
            if (field == 1) {
                q.setText(TextFile.clean(in.readText("New question: ", 5, 300)));
            } else if (field == 2) {
                int k = "ABCD".indexOf(in.readChoice("Which option (A-D)? ", "ABCD"));
                q.setOption(k, TextFile.clean(in.readText("New text: ", 1, 150)));
            } else if (field == 3) {
                q.setAnswer("ABCD".indexOf(in.readChoice("New correct option (A-D): ", "ABCD")));
            } else if (field == 4) {
                q.setHint(TextFile.clean(in.readText("New hint: ", 3, 200)));
            } else if (field == 5) {
                q.setExplain(TextFile.clean(in.readText("New explanation: ", 3, 400)));
            } else {
                q.setDifficulty(Menus.pickDifficulty(in));
            }
            bank.save();
            System.out.println("Saved " + id + ".");
        } catch (QuestionNotFoundException e) {
            System.out.println(e.getMessage());
        }
    }

    /** Deletes a question after asking to confirm. */
    private void deleteQuestion(QuestionBank bank, InputReader in) {
        String id = in.readText("Question id to delete: ", 2, 20);
        try {
            Question q = bank.get(id);
            System.out.println(Question.plain(q.getText()));
            if (in.confirm("Delete this question?")) {
                bank.delete(id);
                System.out.println("Deleted " + id + ".");
            }
        } catch (QuestionNotFoundException e) {
            System.out.println(e.getMessage());
        }
    }

    /** Lists the items (each describes itself: polymorphism) and changes one item's price, stock limit or level. */
    private void manageShop(App app, InputReader in) {
        ShopItem[] items = app.getShop().getItems();
        System.out.println();
        for (int i = 0; i < items.length; i++) {
            System.out.println((i + 1) + ". " + items[i].describe());
            System.out.println("   price " + items[i].getPrice() + ", stock limit " + items[i].getStockLimit()
                    + ", minimum level " + items[i].getMinLevel());
        }
        int choice = in.readInt("Edit which item (0 to go back)? ", 0, items.length);
        if (choice == 0) {
            return;
        }
        ShopItem item = items[choice - 1];
        int field = in.readInt("1. Price  2. Stock limit  3. Minimum level  0. Cancel: ", 0, 3);
        if (field == 1) {
            item.setPrice(in.readInt("New price (1 to 999): ", 1, 999));
        } else if (field == 2) {
            item.setStockLimit(in.readInt("New stock limit (1 to 99): ", 1, 99));
        } else if (field == 3) {
            item.setMinLevel(in.readInt("New minimum level (1 to " + app.getRules().maxLevel() + "): ", 1, app.getRules().maxLevel()));
        } else {
            return;
        }
        app.getShop().save();
        System.out.println("Saved. " + item.describe());
    }

    /** Gives a student extra coins, for demos or prizes. */
    private void grantCoins(App app, InputReader in) {
        String username = in.readText("Student's username: ", 1, 30);
        User u = app.getUsers().find(username);
        if (!(u instanceof Student)) {
            System.out.println("There is no student called " + username + ".");
            return;
        }
        Student s = (Student) u;
        int amount = in.readInt("Coins to give (1 to 500): ", 1, 500);
        s.addCoins(amount);
        app.getUsers().save();
        System.out.println(s.getNickname() + " now has " + s.getCoins() + " coins.");
    }

    /** Saves a leaderboard report first, then sets every student's XP and streak to 0. */
    private void resetLeaderboard(App app, InputReader in) {
        System.out.println("This sets every student's XP (and so their level) back to 0. Coins, items and lessons stay.");
        if (!in.confirm("Reset the leaderboard?")) {
            return;
        }
        app.getReports().leaderboard(app.getUsers().students());
        app.getUsers().resetXp();
        System.out.println("Done. The old standings are saved in reports/leaderboard_report.txt.");
    }

    private static void print(String[] lines, String file) {
        System.out.println();
        for (int i = 0; i < lines.length; i++) {
            System.out.println(lines[i]);
        }
        System.out.println("Saved to reports/" + file + ".");
    }
}
