package quiz;

import core.Student;
import core.TextFile;
import game.GameRules;
import game.Leaderboard;
import java.time.LocalDateTime;

/**
 * Builds the two lecturer reports as plain text and saves them in data/reports/.
 * Each method returns the lines too, so the admin menu can print them.
 */
public class ReportService {
    private String dir;
    private GameRules rules;
    private QuizService quiz;
    private LessonService lessons;

    public ReportService(String dir, GameRules rules, QuizService quiz, LessonService lessons) {
        this.dir = dir;
        this.rules = rules;
        this.quiz = quiz;
        this.lessons = lessons;
    }

    /** leaderboard_report.txt: every student ranked by XP (nicknames only). */
    public String[] leaderboard(Student[] students) {
        Student[] ranked = Leaderboard.ranked(students);
        String[] lines = new String[ranked.length + 4];
        lines[0] = "NousGate leaderboard, " + LocalDateTime.now().withNano(0);
        lines[1] = "";
        lines[2] = pad("Rank", 6) + pad("Nickname", 14) + pad("Level", 7) + pad("Title", 18) + "XP";
        for (int i = 0; i < ranked.length; i++) {
            int level = rules.levelFor(ranked[i].getXp());
            lines[i + 3] = pad("" + (i + 1), 6) + pad(ranked[i].getNickname(), 14) + pad("" + level, 7)
                    + pad(rules.titleFor(level), 18) + ranked[i].getXp();
        }
        lines[lines.length - 1] = ranked.length + " student(s).";
        TextFile.writeLines(dir + "/leaderboard_report.txt", lines, lines.length);
        return lines;
    }

    /** class_results_report.txt: answers, accuracy, lessons and level for every student, by username. */
    public String[] classResults(Student[] students) {
        String[] lines = new String[students.length + 4];
        lines[0] = "NousGate class results, " + LocalDateTime.now().withNano(0);
        lines[1] = "";
        lines[2] = pad("Username", 14) + pad("Nickname", 14) + pad("Answers", 9) + pad("Correct", 9)
                + pad("Accuracy", 10) + pad("Lessons", 9) + pad("Level", 7) + pad("XP", 6) + "Coins";
        int totalLessons = lessons.total("");
        for (int i = 0; i < students.length; i++) {
            Student s = students[i];
            int answers = quiz.attemptCount(s.getUsername());
            int correct = quiz.correctCount(s.getUsername());
            String accuracy = answers == 0 ? "-" : (correct * 100 / answers) + "%";
            lines[i + 3] = pad(s.getUsername(), 14) + pad(s.getNickname(), 14) + pad("" + answers, 9) + pad("" + correct, 9)
                    + pad(accuracy, 10) + pad(lessons.doneCount(s.getUsername()) + "/" + totalLessons, 9)
                    + pad("" + rules.levelFor(s.getXp()), 7) + pad("" + s.getXp(), 6) + s.getCoins();
        }
        lines[lines.length - 1] = students.length + " student(s).";
        TextFile.writeLines(dir + "/class_results_report.txt", lines, lines.length);
        return lines;
    }

    /** Pads text with spaces to a column width. */
    private static String pad(String text, int width) {
        String s = text;
        while (s.length() < width) {
            s = s + " ";
        }
        return s + " ";
    }
}
