package quiz;

import core.TextFile;

/**
 * Every question, in a plain Question[] array with a counter.
 * Searching, adding, deleting and filtering are all written as loops.
 */
public class QuestionBank {
    private Question[] items = new Question[64];
    private int count = 0;
    private String path;

    /** Loads questions.txt. Broken lines are skipped with a message. */
    public QuestionBank(String path) {
        this.path = path;
        String[] lines = TextFile.readLines(path);
        for (int i = 0; i < lines.length; i++) {
            Question q = Question.fromLine(lines[i]);
            if (q == null) {
                System.out.println("Skipped a bad line in " + path + " (line " + (i + 1) + ").");
            } else {
                append(q);
            }
        }
    }

    public synchronized int count() {
        return count;
    }

    /** Finds a question by id, or null. Used by grading, where an unknown id is simply "not tracked". */
    public synchronized Question find(String id) {
        for (int i = 0; i < count; i++) {
            if (items[i].getId().equals(id)) {
                return items[i];
            }
        }
        return null;
    }

    /** Finds a question by id, or throws when it is not there (used by the admin menu). */
    public synchronized Question get(String id) throws QuestionNotFoundException {
        Question q = find(id);
        if (q == null) {
            throw new QuestionNotFoundException("There is no question with id " + id + ".");
        }
        return q;
    }

    /** Adds a question and saves the file. */
    public synchronized void add(Question q) {
        append(q);
        save();
    }

    /** Removes a question by moving every later question one place to the left, then saves. */
    public synchronized void delete(String id) throws QuestionNotFoundException {
        for (int i = 0; i < count; i++) {
            if (items[i].getId().equals(id)) {
                for (int j = i; j < count - 1; j++) {
                    items[j] = items[j + 1];
                }
                items[count - 1] = null;
                count--;
                save();
                return;
            }
        }
        throw new QuestionNotFoundException("There is no question with id " + id + ".");
    }

    /** The next free id in a module, for example m6aq57 after m6aq56. */
    public synchronized String nextId(String module) {
        int highest = 0;
        String prefix = module + "q";
        for (int i = 0; i < count; i++) {
            String id = items[i].getId();
            if (id.startsWith(prefix)) {
                try {
                    int n = Integer.parseInt(id.substring(prefix.length()));
                    if (n > highest) {
                        highest = n;
                    }
                } catch (NumberFormatException e) {
                    // an id with letters after the prefix: ignore it
                }
            }
        }
        return prefix + (highest + 1);
    }

    /** Questions of one module ("" for both) and one topic ("" for all), in a new array. */
    public synchronized Question[] filter(String module, String topic) {
        Question[] found = new Question[count];
        int n = 0;
        for (int i = 0; i < count; i++) {
            Question q = items[i];
            if ((module.length() == 0 || q.getModule().equals(module)) && (topic.length() == 0 || q.getTopic().equals(topic))) {
                found[n] = q;
                n++;
            }
        }
        Question[] exact = new Question[n];
        for (int i = 0; i < n; i++) {
            exact[i] = found[i];
        }
        return exact;
    }

    /** Every different topic of a module ("" for both), in the order they first appear. */
    public synchronized String[] topics(String module) {
        String[] found = new String[count];
        int n = 0;
        for (int i = 0; i < count; i++) {
            if (module.length() > 0 && !items[i].getModule().equals(module)) {
                continue;
            }
            boolean seen = false;
            for (int j = 0; j < n; j++) {
                if (found[j].equals(items[i].getTopic())) {
                    seen = true;
                }
            }
            if (!seen) {
                found[n] = items[i].getTopic();
                n++;
            }
        }
        String[] exact = new String[n];
        for (int i = 0; i < n; i++) {
            exact[i] = found[i];
        }
        return exact;
    }

    /** Rewrites questions.txt from the array. */
    public synchronized void save() {
        String[] lines = new String[count];
        for (int i = 0; i < count; i++) {
            lines[i] = items[i].toFileLine();
        }
        TextFile.writeLines(path, lines, count);
    }

    /** Mixes an array into random order (Fisher-Yates: swap each place with a random earlier one). */
    public static void shuffle(Question[] list) {
        for (int i = list.length - 1; i > 0; i--) {
            int j = (int) (Math.random() * (i + 1));
            Question temp = list[i];
            list[i] = list[j];
            list[j] = temp;
        }
    }

    /** The same shuffle for whole numbers (used for the order of options A to D). */
    public static void shuffle(int[] list) {
        for (int i = list.length - 1; i > 0; i--) {
            int j = (int) (Math.random() * (i + 1));
            int temp = list[i];
            list[i] = list[j];
            list[j] = temp;
        }
    }

    /** Adds to the array without saving, growing it when full. */
    private void append(Question q) {
        if (count == items.length) {
            Question[] bigger = new Question[items.length * 2];
            for (int i = 0; i < count; i++) {
                bigger[i] = items[i];
            }
            items = bigger;
        }
        items[count] = q;
        count++;
    }
}
