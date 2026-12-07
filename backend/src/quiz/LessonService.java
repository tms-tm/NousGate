package quiz;

import core.Student;
import core.TextFile;
import core.UserManager;
import game.GameRules;
import game.Inventory;
import java.time.LocalDate;

/**
 * Lesson concepts (lessons.txt: module|conceptId|title) and who has finished which
 * (lesson_progress.txt: username|module|conceptId|date). The first time a student finishes a
 * concept it pays the lesson reward; finished concepts also unlock Bit in the shop.
 */
public class LessonService {
    private String[] modules;
    private String[] conceptIds;
    private String[] titles;
    private int lessonCount = 0;

    private String progressPath;
    private String[] doneUser = new String[64];
    private String[] doneModule = new String[64];
    private String[] doneConcept = new String[64];
    private int doneCount = 0;

    private UserManager users;
    private GameRules rules;
    private Inventory inventory;

    public LessonService(String lessonsPath, String progressPath, UserManager users, GameRules rules, Inventory inventory) {
        this.progressPath = progressPath;
        this.users = users;
        this.rules = rules;
        this.inventory = inventory;
        String[] lines = TextFile.readLines(lessonsPath);
        modules = new String[lines.length];
        conceptIds = new String[lines.length];
        titles = new String[lines.length];
        for (int i = 0; i < lines.length; i++) {
            String[] f = TextFile.split(lines[i]);
            if (f.length == 3) {
                modules[lessonCount] = f[0];
                conceptIds[lessonCount] = f[1];
                titles[lessonCount] = f[2];
                lessonCount++;
            }
        }
        String[] done = TextFile.readLines(progressPath);
        for (int i = 0; i < done.length; i++) {
            String[] f = TextFile.split(done[i]);
            if (f.length == 4) {
                record(f[0], f[1], f[2]);
            }
        }
    }

    /**
     * Marks one concept finished. The first time pays coins and XP (and any level-up gifts);
     * a repeat pays nothing. A concept not in lessons.txt (a worked example) is not tracked.
     */
    public synchronized GradeResult complete(Student s, String module, String conceptId) {
        if (!exists(module, conceptId)) {
            return GradeResult.notTracked();
        }
        if (isDone(s.getUsername(), module, conceptId)) {
            int level = rules.levelFor(s.getXp());
            return new GradeResult(true, true, false, 0, 0, s.getCoins(), level, false, rules.titleFor(level));
        }
        int levelBefore = rules.levelFor(s.getXp());
        record(s.getUsername(), module, conceptId);
        TextFile.appendLine(progressPath, s.getUsername() + "|" + module + "|" + conceptId + "|" + LocalDate.now());
        s.addCoins(rules.getLessonCoins());
        s.addXp(rules.getLessonXp());
        users.save();
        int levelAfter = rules.levelFor(s.getXp());
        GradeResult r = new GradeResult(true, true, true, rules.getLessonCoins(), rules.getLessonXp(), s.getCoins(),
                levelAfter, levelAfter > levelBefore, rules.titleFor(levelAfter));
        r.setGift(inventory.grantPerks(s.getUsername(), rules, levelBefore, levelAfter));
        return r;
    }

    /** How many concepts this student has finished (in either module). */
    public synchronized int doneCount(String username) {
        int n = 0;
        for (int i = 0; i < doneCount; i++) {
            if (doneUser[i].equals(username)) {
                n++;
            }
        }
        return n;
    }

    /** How many concepts this student has finished in one module. */
    public synchronized int doneCount(String username, String module) {
        int n = 0;
        for (int i = 0; i < doneCount; i++) {
            if (doneUser[i].equals(username) && doneModule[i].equals(module)) {
                n++;
            }
        }
        return n;
    }

    /** Number of concepts in a module ("" for both). */
    public int total(String module) {
        int n = 0;
        for (int i = 0; i < lessonCount; i++) {
            if (module.length() == 0 || modules[i].equals(module)) {
                n++;
            }
        }
        return n;
    }

    /** The titles of a module's concepts, each marked [x] when this student has finished it. */
    public synchronized String[] checklist(String username, String module) {
        String[] list = new String[total(module)];
        int n = 0;
        for (int i = 0; i < lessonCount; i++) {
            if (modules[i].equals(module)) {
                list[n] = (isDone(username, module, conceptIds[i]) ? "[x] " : "[ ] ") + titles[i];
                n++;
            }
        }
        return list;
    }

    private boolean exists(String module, String conceptId) {
        for (int i = 0; i < lessonCount; i++) {
            if (modules[i].equals(module) && conceptIds[i].equals(conceptId)) {
                return true;
            }
        }
        return false;
    }

    private boolean isDone(String username, String module, String conceptId) {
        for (int i = 0; i < doneCount; i++) {
            if (doneUser[i].equals(username) && doneModule[i].equals(module) && doneConcept[i].equals(conceptId)) {
                return true;
            }
        }
        return false;
    }

    /** Adds one finished concept to the arrays, growing them when full. */
    private void record(String username, String module, String conceptId) {
        if (doneCount == doneUser.length) {
            String[] u = new String[doneCount * 2];
            String[] m = new String[doneCount * 2];
            String[] c = new String[doneCount * 2];
            for (int i = 0; i < doneCount; i++) {
                u[i] = doneUser[i];
                m[i] = doneModule[i];
                c[i] = doneConcept[i];
            }
            doneUser = u;
            doneModule = m;
            doneConcept = c;
        }
        doneUser[doneCount] = username;
        doneModule[doneCount] = module;
        doneConcept[doneCount] = conceptId;
        doneCount++;
    }
}
