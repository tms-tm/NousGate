package web;

import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import core.App;
import core.InvalidInputException;
import core.InvalidNicknameException;
import core.LoginFailedException;
import core.Student;
import core.User;
import game.GameException;
import game.GameRules;
import game.HintItem;
import game.Inventory;
import game.InsufficientCoinsException;
import game.ItemLimitReachedException;
import game.Leaderboard;
import game.Shop;
import game.ShopItem;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import quiz.GradeResult;
import quiz.Question;
import quiz.QuizService;

/**
 * Every /api/ endpoint. Each one reads a small JSON body, calls a service (the same ones the text menu
 * uses) and answers with JSON. The browser sends its session token in the X-Session header.
 * Any error becomes a JSON {"error": "..."} message, so bad input never crashes the server.
 */
public class ApiHandler implements HttpHandler {
    private static final int MAX_BODY = 16 * 1024;
    private App app;

    public ApiHandler(App app) {
        this.app = app;
    }

    @Override
    public void handle(HttpExchange ex) throws IOException {
        int status = 200;
        String reply;
        try {
            String method = ex.getRequestMethod();
            String body = method.equals("POST") ? readBody(ex) : "";
            String token = ex.getRequestHeaders().getFirst("X-Session");
            reply = route(method, ex.getRequestURI().getPath(), body, token);
        } catch (ApiException e) {
            status = e.getStatus();
            reply = "{" + Json.field("error", e.getMessage()) + "}";
        } catch (Exception e) {
            status = 500;
            reply = "{" + Json.field("error", "Something went wrong on the server. Try again.") + "}";
            System.out.println("Server error: " + e);
        }
        byte[] bytes = reply.getBytes(StandardCharsets.UTF_8);
        ex.getResponseHeaders().set("Content-Type", "application/json; charset=utf-8");
        ex.getResponseHeaders().set("Cache-Control", "no-store");
        ex.sendResponseHeaders(status, bytes.length);
        OutputStream out = ex.getResponseBody();
        out.write(bytes);
        out.close();
    }

    /** Picks the endpoint for a method and path. */
    private String route(String method, String path, String body, String token) throws ApiException {
        if (path.equals("/api/register")) {
            needMethod(method, "POST");
            return register(body);
        } else if (path.equals("/api/login")) {
            needMethod(method, "POST");
            return login(body);
        } else if (path.equals("/api/logout")) {
            needMethod(method, "POST");
            app.getUsers().endSession(token);
            return "{" + Json.field("ok", true) + "}";
        } else if (path.equals("/api/profile")) {
            needMethod(method, "GET");
            return profile(needStudent(token));
        } else if (path.equals("/api/quiz/answer")) {
            needMethod(method, "POST");
            return answer(needStudent(token), body);
        } else if (path.equals("/api/quiz/explain")) {
            needMethod(method, "POST");
            needStudent(token);
            return explain(body);
        } else if (path.equals("/api/tutor/topics")) {
            needMethod(method, "GET");
            needStudent(token);
            return topics();
        } else if (path.equals("/api/tutor/ask")) {
            needMethod(method, "POST");
            Student s = needStudent(token);
            if (!app.getShop().hasTutor(s)) {
                throw new ApiException(403, "Ask Bit needs the Bit tutor. Buy it in the shop first.");
            }
            return ask(body);
        } else if (path.equals("/api/shop")) {
            needMethod(method, "GET");
            return shop(needStudent(token));
        } else if (path.equals("/api/shop/buy")) {
            needMethod(method, "POST");
            return buy(needStudent(token), body);
        } else if (path.equals("/api/inventory")) {
            needMethod(method, "GET");
            return inventory(needStudent(token));
        } else if (path.equals("/api/items/use")) {
            needMethod(method, "POST");
            return useItem(needStudent(token), body);
        } else if (path.equals("/api/leaderboard")) {
            needMethod(method, "GET");
            return leaderboard(needStudent(token));
        } else if (path.equals("/api/lessons/complete")) {
            needMethod(method, "POST");
            return completeLesson(needStudent(token), body);
        }
        throw new ApiException(404, "There is no endpoint " + path + ".");
    }

    /** POST /api/register {username, pin, nickname}: creates a student and logs them in. */
    private String register(String body) throws ApiException {
        try {
            Student s = app.getUsers().register(text(body, "username"), text(body, "pin"), text(body, "nickname"));
            String token = app.getUsers().startSession(s);
            return "{" + Json.field("token", token) + "," + Json.field("nickname", s.getNickname()) + ","
                    + Json.field("coins", s.getCoins()) + "}";
        } catch (InvalidInputException e) {
            throw new ApiException(400, e.getMessage());
        } catch (InvalidNicknameException e) {
            throw new ApiException(400, e.getMessage());
        }
    }

    /** POST /api/login {username, pin}: students only; the admin uses the text menu. */
    private String login(String body) throws ApiException {
        try {
            User u = app.getUsers().login(text(body, "username"), text(body, "pin"));
            if (!(u instanceof Student)) {
                throw new ApiException(403, "Admin accounts use the text menu, not the website.");
            }
            String token = app.getUsers().startSession(u);
            return "{" + Json.field("token", token) + "," + Json.field("nickname", u.getNickname()) + "}";
        } catch (LoginFailedException e) {
            throw new ApiException(401, e.getMessage());
        }
    }

    /** GET /api/profile: level, title, XP and the other numbers the game page shows. */
    private String profile(Student s) {
        GameRules rules = app.getRules();
        QuizService quiz = app.getQuiz();
        int level = rules.levelFor(s.getXp());
        int next = level < rules.maxLevel() ? rules.xpForLevel(level + 1) : s.getXp();
        return "{" + Json.field("nickname", s.getNickname()) + "," + Json.field("level", level) + ","
                + Json.field("maxLevel", rules.maxLevel()) + "," + Json.field("title", rules.titleFor(level)) + ","
                + Json.field("perk", rules.perkTextFor(level)) + "," + Json.field("xp", s.getXp()) + ","
                + Json.field("levelXp", rules.xpForLevel(level)) + "," + Json.field("nextLevelXp", next) + ","
                + Json.field("coins", s.getCoins()) + "," + Json.field("hintLevel", s.getHintLevel()) + ","
                + Json.field("boostLeft", s.getBoostLeft()) + "," + Json.field("streak", s.getStreak()) + ","
                + Json.field("discount", rules.discountFor(level)) + ","
                + Json.field("lessonsDone", app.getLessons().doneCount(s.getUsername())) + ","
                + Json.field("lessonsTotal", app.getLessons().total("")) + ","
                + Json.field("tutor", app.getShop().hasTutor(s)) + ","
                + Json.field("bestStreak", s.getBestStreak()) + ","
                + Json.field("answered", quiz.attemptCount(s.getUsername())) + ","
                + Json.field("correct", quiz.correctCount(s.getUsername())) + ","
                + Json.field("m6aRight", quiz.masteredCount(s.getUsername(), "m6a")) + ","
                + Json.field("m6aTotal", app.getQuestions().filter("m6a", "").length) + ","
                + Json.field("m6bRight", quiz.masteredCount(s.getUsername(), "m6b")) + ","
                + Json.field("m6bTotal", app.getQuestions().filter("m6b", "").length) + "}";
    }

    /**
     * POST /api/quiz/answer {qid, pick, hint, charm}: Java grades the answer and pays the reward.
     * pick is the stored option index 0 to 3, or -1 for Flee. charm true on a Flee uses a Flee charm,
     * which Java takes from the inventory, so the streak is kept only if the charm was really owned.
     */
    private String answer(Student s, String body) throws ApiException {
        String qid = text(body, "qid");
        if (qid.length() == 0) {
            throw new ApiException(400, "The answer needs a question id.");
        }
        int pick = Json.getInt(body, "pick", -2);
        boolean keepStreak = false;
        if (pick == -1 && Json.getBool(body, "charm") && app.getQuestions().find(qid) != null) {
            ShopItem charm = app.getShop().findType("FLEE");
            try {
                app.getShop().useItem(s, charm == null ? "" : charm.getId());
                keepStreak = true;
            } catch (GameException e) {
                throw new ApiException(400, e.getMessage());
            }
        }
        GradeResult r = app.getQuiz().grade(s, qid, pick, Json.getBool(body, "hint"), keepStreak);
        if (!r.isTracked()) {
            return "{" + Json.field("tracked", false) + "}";
        }
        return "{" + Json.field("tracked", true) + "," + Json.field("correct", r.isCorrect()) + ","
                + Json.field("firstTime", r.isFirstTime()) + "," + rewardFields(r) + ","
                + Json.field("streak", s.getStreak()) + "," + Json.field("keptStreak", keepStreak) + "}";
    }

    /** coins, xp, balance, level, levelUp, title and gift: shared by quiz answers and lessons. */
    private static String rewardFields(GradeResult r) {
        return Json.field("coins", r.getCoins()) + "," + Json.field("xp", r.getXp()) + ","
                + Json.field("balance", r.getBalance()) + "," + Json.field("level", r.getLevel()) + ","
                + Json.field("levelUp", r.isLevelUp()) + "," + Json.field("title", r.getTitle()) + ","
                + Json.field("gift", r.getGift());
    }

    /**
     * GET /api/shop: every item with this student's price and its state: "ok" (can buy), "coins"
     * (not enough coins), "limit" (already holds the most allowed) or "locked" (level or lessons), plus the reason.
     */
    private String shop(Student s) {
        Shop shop = app.getShop();
        ShopItem[] items = shop.getItems();
        int lessonsDone = app.getLessons().doneCount(s.getUsername());
        StringBuilder out = new StringBuilder("{" + Json.field("balance", s.getCoins()) + ",\"items\":[");
        for (int i = 0; i < items.length; i++) {
            String state = "ok";
            String reason = "";
            try {
                shop.checkPurchase(s, items[i], lessonsDone);
            } catch (InsufficientCoinsException e) {
                state = "coins";
                reason = e.getMessage();
            } catch (ItemLimitReachedException e) {
                state = "limit";
                reason = e.getMessage();
            } catch (GameException e) {
                state = "locked";
                reason = e.getMessage();
            }
            if (i > 0) {
                out.append(',');
            }
            out.append("{").append(Json.field("id", items[i].getId())).append(',')
                    .append(Json.field("type", items[i].typeCode())).append(',')
                    .append(Json.field("name", items[i].getName())).append(',')
                    .append(Json.field("description", items[i].getDescription())).append(',')
                    .append(Json.field("price", shop.priceFor(items[i], s))).append(',')
                    .append(Json.field("basePrice", items[i].getPrice())).append(',')
                    .append(Json.field("held", shop.getInventory().count(s.getUsername(), items[i].getId()))).append(',')
                    .append(Json.field("permanent", !items[i].isConsumable())).append(',')
                    .append(Json.field("state", state)).append(',')
                    .append(Json.field("reason", reason)).append('}');
        }
        return out.append("]}").toString();
    }

    /** POST /api/shop/buy {item}: buys one. Every rule is checked again here, never trusted from the page. */
    private String buy(Student s, String body) throws ApiException {
        String id = text(body, "item");
        try {
            String message = app.getShop().buy(s, id, app.getLessons().doneCount(s.getUsername()));
            return "{" + Json.field("message", message) + "," + Json.field("balance", s.getCoins()) + ","
                    + Json.field("held", app.getShop().getInventory().count(s.getUsername(), id)) + "}";
        } catch (GameException e) {
            throw new ApiException(400, e.getMessage());
        }
    }

    /** GET /api/inventory: the items this student holds. */
    private String inventory(Student s) {
        ShopItem[] items = app.getShop().getItems();
        Inventory inv = app.getShop().getInventory();
        StringBuilder out = new StringBuilder("{" + Json.field("hintLevel", s.getHintLevel()) + ","
                + Json.field("boostLeft", s.getBoostLeft()) + ",\"items\":[");
        boolean first = true;
        for (int i = 0; i < items.length; i++) {
            int held = inv.count(s.getUsername(), items[i].getId());
            if (held > 0) {
                out.append(first ? "" : ",").append("{").append(Json.field("id", items[i].getId())).append(',')
                        .append(Json.field("type", items[i].typeCode())).append(',')
                        .append(Json.field("name", items[i].getName())).append(',')
                        .append(Json.field("quantity", held)).append('}');
                first = false;
            }
        }
        return out.append("]}").toString();
    }

    /**
     * POST /api/items/use {item, qid}: a hint scroll (needs qid) returns the hint and the stored indices of
     * the wrong options to cross out; a Boost switches on double coins. Flee charms go with the answer instead.
     */
    private String useItem(Student s, String body) throws ApiException {
        ShopItem item = app.getShop().find(text(body, "item"));
        if (item == null) {
            throw new ApiException(400, "There is no such item.");
        }
        Question q = null;
        if (item instanceof HintItem) {
            q = app.getQuestions().find(text(body, "qid"));
            if (q == null) {
                throw new ApiException(400, "A hint scroll works on a 6A or 6B quiz question.");
            }
        } else if (item.typeCode().equals("FLEE")) {
            throw new ApiException(400, "A Flee charm is used when you flee: send charm true with the answer.");
        }
        String message;
        try {
            message = app.getShop().useItem(s, item.getId());
        } catch (GameException e) {
            throw new ApiException(400, e.getMessage());
        }
        String out = "{" + Json.field("message", message) + ","
                + Json.field("left", app.getShop().getInventory().count(s.getUsername(), item.getId())) + ","
                + Json.field("boostLeft", s.getBoostLeft());
        if (q != null) {
            int[] remove = ((HintItem) item).optionsToRemove(q, s.getHintLevel());
            out = out + "," + Json.field("hint", q.getHint()) + ",\"remove\":[";
            for (int i = 0; i < remove.length; i++) {
                out = out + (i > 0 ? "," : "") + remove[i];
            }
            out = out + "]";
        }
        return out + "}";
    }

    /** GET /api/leaderboard: the top 10 (nicknames only) and this student's own place. */
    private String leaderboard(Student s) {
        GameRules rules = app.getRules();
        Student[] ranked = Leaderboard.ranked(app.getUsers().students());
        Student[] top = Leaderboard.top(ranked, 10);
        StringBuilder out = new StringBuilder("{" + Json.field("rank", Leaderboard.rankOf(ranked, s)) + ","
                + Json.field("players", ranked.length) + ",\"top\":[");
        for (int i = 0; i < top.length; i++) {
            int level = rules.levelFor(top[i].getXp());
            out.append(i > 0 ? "," : "").append("{").append(Json.field("rank", i + 1)).append(',')
                    .append(Json.field("nickname", top[i].getNickname())).append(',')
                    .append(Json.field("level", level)).append(',')
                    .append(Json.field("title", rules.titleFor(level))).append(',')
                    .append(Json.field("xp", top[i].getXp())).append(',')
                    .append(Json.field("you", top[i] == s)).append('}');
        }
        return out.append("]}").toString();
    }

    /** POST /api/lessons/complete {module, concept}: the first finish of a lesson concept pays coins and XP. */
    private String completeLesson(Student s, String body) {
        GradeResult r = app.getLessons().complete(s, text(body, "module"), text(body, "concept"));
        if (!r.isTracked()) {
            return "{" + Json.field("tracked", false) + "}";
        }
        return "{" + Json.field("tracked", true) + "," + Json.field("first", r.isFirstTime()) + ","
                + rewardFields(r) + "," + Json.field("lessonsDone", app.getLessons().doneCount(s.getUsername())) + "}";
    }

    /** POST /api/quiz/explain {qid, pick}: Bit explains why a wrong option is wrong. */
    private String explain(String body) throws ApiException {
        Question q = app.getQuestions().find(text(body, "qid"));
        if (q == null) {
            throw new ApiException(404, "That question does not exist.");
        }
        int pick = Json.getInt(body, "pick", -1);
        if (pick < 0 || pick > 3 || q.isCorrect(pick)) {
            throw new ApiException(400, "Bit can only explain a wrong option (pick 0 to 3).");
        }
        return reply(app.getExplainer().explain(q, pick));
    }

    /** GET /api/tutor/topics: the topics Ask Bit accepts. */
    private String topics() {
        String[] topics = app.getTutor().topics();
        StringBuilder list = new StringBuilder("{\"topics\":[");
        for (int i = 0; i < topics.length; i++) {
            if (i > 0) {
                list.append(',');
            }
            list.append('"').append(Json.escape(topics[i])).append('"');
        }
        return list.append("]}").toString();
    }

    /** POST /api/tutor/ask {topic, question}: one question to Bit about one topic. */
    private String ask(String body) throws ApiException {
        try {
            return reply(app.getTutor().ask(text(body, "topic"), text(body, "question")));
        } catch (InvalidInputException e) {
            throw new ApiException(400, e.getMessage());
        }
    }

    private static String reply(AiReply r) {
        return "{" + Json.field("text", r.getText()) + "," + Json.field("source", r.source()) + "}";
    }

    /** The logged-in student for a token, or a 401 / 403 error. */
    private Student needStudent(String token) throws ApiException {
        User u = app.getUsers().findSession(token);
        if (u == null) {
            throw new ApiException(401, "Log in first.");
        }
        if (!(u instanceof Student)) {
            throw new ApiException(403, "Only students can do this.");
        }
        return (Student) u;
    }

    private static void needMethod(String method, String expected) throws ApiException {
        if (!method.equals(expected)) {
            throw new ApiException(405, "Use " + expected + " for this endpoint.");
        }
    }

    /** A string field from the body, or "" when it is missing. */
    private static String text(String body, String key) {
        String value = Json.get(body, key);
        return value == null ? "" : value.trim();
    }

    /** Reads the request body as UTF-8 text. Bodies over 16 KB are refused. */
    private static String readBody(HttpExchange ex) throws IOException, ApiException {
        InputStream in = ex.getRequestBody();
        byte[] bytes = in.readNBytes(MAX_BODY + 1);
        in.close();
        if (bytes.length > MAX_BODY) {
            throw new ApiException(413, "That request is too large.");
        }
        return new String(bytes, StandardCharsets.UTF_8);
    }
}
