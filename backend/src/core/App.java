package core;

import game.GameRules;
import game.Inventory;
import game.Shop;
import quiz.LessonService;
import quiz.QuestionBank;
import quiz.QuizService;
import quiz.ReportService;
import web.AIHelper;
import web.AiLog;
import web.MistakeExplainer;
import web.TutorChat;

/**
 * Holds one of each service. The text menu and the web server both use this same object,
 * so there is only one set of business rules and one copy of the data.
 */
public class App {
    private String dataDir;
    private GameRules rules;
    private UserManager users;
    private QuestionBank questions;
    private QuizService quiz;
    private Shop shop;
    private LessonService lessons;
    private ReportService reports;
    private MistakeExplainer explainer;
    private TutorChat tutor;

    /** Loads every data file from dataDir (for example "data"). config holds the AI key, if there is one. */
    public App(String dataDir, Config config) {
        this.dataDir = dataDir;
        rules = new GameRules(dataDir + "/game_rules.txt");
        users = new UserManager(dataDir + "/users.txt", rules.getStartCoins());
        questions = new QuestionBank(dataDir + "/questions.txt");
        Inventory inventory = new Inventory(dataDir + "/inventory.txt");
        quiz = new QuizService(questions, users, rules, inventory, dataDir + "/attempts.txt");
        shop = new Shop(dataDir + "/shop_items.txt", dataDir + "/transactions.txt", inventory, rules, users);
        lessons = new LessonService(dataDir + "/lessons.txt", dataDir + "/lesson_progress.txt", users, rules, inventory);
        reports = new ReportService(dataDir + "/reports", rules, quiz, lessons);
        AIHelper ai = new AIHelper(config);
        AiLog log = new AiLog(dataDir + "/ai_log.txt");
        explainer = new MistakeExplainer(ai, log);
        tutor = new TutorChat(ai, log, questions);
    }

    public String getDataDir() {
        return dataDir;
    }

    public GameRules getRules() {
        return rules;
    }

    public UserManager getUsers() {
        return users;
    }

    public QuestionBank getQuestions() {
        return questions;
    }

    public QuizService getQuiz() {
        return quiz;
    }

    public Shop getShop() {
        return shop;
    }

    public LessonService getLessons() {
        return lessons;
    }

    public ReportService getReports() {
        return reports;
    }

    public MistakeExplainer getExplainer() {
        return explainer;
    }

    public TutorChat getTutor() {
        return tutor;
    }
}
