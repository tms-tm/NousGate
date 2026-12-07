package game;

import core.Student;

/**
 * Ranks students by XP with a hand-written selection sort over a copy of the array.
 * Ties go to the nickname from A to Z. Only nicknames are shown.
 */
public class Leaderboard {

    /** Every student, best first, in a new array (the original order is not changed). */
    public static Student[] ranked(Student[] students) {
        Student[] list = new Student[students.length];
        for (int i = 0; i < students.length; i++) {
            list[i] = students[i];
        }
        for (int i = 0; i < list.length - 1; i++) {
            int best = i;
            for (int j = i + 1; j < list.length; j++) {
                if (comesBefore(list[j], list[best])) {
                    best = j;
                }
            }
            Student swap = list[i];
            list[i] = list[best];
            list[best] = swap;
        }
        return list;
    }

    /** The first n of a ranked array (fewer if there are not that many students). */
    public static Student[] top(Student[] ranked, int n) {
        Student[] top = new Student[Math.min(n, ranked.length)];
        for (int i = 0; i < top.length; i++) {
            top[i] = ranked[i];
        }
        return top;
    }

    /** A student's place, 1 for first, or 0 when not in the list. */
    public static int rankOf(Student[] ranked, Student s) {
        for (int i = 0; i < ranked.length; i++) {
            if (ranked[i] == s) {
                return i + 1;
            }
        }
        return 0;
    }

    /** True when a should be ranked above b. */
    static boolean comesBefore(Student a, Student b) {
        // level comes from XP, so equal XP always means equal level: the nickname settles the tie
        if (a.getXp() != b.getXp()) {
            return a.getXp() > b.getXp();
        }
        return a.getNickname().compareToIgnoreCase(b.getNickname()) < 0;
    }
}
