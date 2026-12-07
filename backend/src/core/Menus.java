package core;

import quiz.Question;
import quiz.QuestionBank;

/** Small text-menu helpers shared by the student and admin menus. */
public class Menus {

    /** Asks for a module. With allowBoth, a third choice returns "" for both modules. */
    public static String pickModule(InputReader in, boolean allowBoth) {
        System.out.println("1. 6A Combinational circuits");
        System.out.println("2. 6B Sequential circuits");
        if (allowBoth) {
            System.out.println("3. Both");
        }
        int choice = in.readInt("Module: ", 1, allowBoth ? 3 : 2);
        if (choice == 1) {
            return "m6a";
        } else if (choice == 2) {
            return "m6b";
        }
        return "";
    }

    /** Lists the topics of a module (or of both) and returns the one picked, or "" for all topics. */
    public static String pickTopic(QuestionBank bank, String module, InputReader in) {
        String[] topics = bank.topics(module);
        System.out.println("0. All topics");
        for (int i = 0; i < topics.length; i++) {
            System.out.println((i + 1) + ". " + topics[i]);
        }
        int choice = in.readInt("Topic: ", 0, topics.length);
        return choice == 0 ? "" : topics[choice - 1];
    }

    /** Asks for Easy, Medium, Hard or Trap. */
    public static String pickDifficulty(InputReader in) {
        int choice = in.readInt("Difficulty (1 Easy, 2 Medium, 3 Hard, 4 Trap): ", 1, 4);
        return Question.DIFFICULTIES[choice - 1];
    }

    /** Prints a question with its options A to D in the stored order. withAnswer also marks the correct one. */
    public static void printQuestion(Question q, boolean withAnswer) {
        System.out.println(q.getId() + "  [" + q.getDifficulty() + "] " + q.getTopic());
        System.out.println(Question.plain(q.getText()));
        for (int k = 0; k < 4; k++) {
            String mark = withAnswer && k == q.getAnswer() ? "  (correct)" : "";
            System.out.println("  " + "ABCD".charAt(k) + ". " + Question.plain(q.getOption(k)) + mark);
        }
    }
}
