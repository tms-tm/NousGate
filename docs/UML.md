# NousGate class diagrams (Mermaid)

Paste each code block into https://mermaid.live and export it as PNG or SVG for the report. GitHub and VS Code (with a Mermaid extension) also draw them in place.

Two diagrams keep each one readable: the main classes, then the exceptions. Getters, setters and small helpers are left out. `*` marks an abstract method; `$` a static one.

## 1. Main classes

```mermaid
classDiagram
    direction LR

    class Main {
        +main(String[] args)$
    }
    class App {
        -GameRules rules
        -UserManager users
        -QuestionBank questions
        -QuizService quiz
        -Shop shop
        -LessonService lessons
        -ReportService reports
        -MistakeExplainer explainer
        -TutorChat tutor
        +App(String dataDir, Config config)
    }
    class Config {
        -String[] keys
        -String[] values
        -int count
        +get(String key, String defaultValue) String
        +getInt(String key, int defaultValue) int
    }
    class TextFile {
        +readLines(String path)$ String[]
        +writeLines(String path, String[] lines, int count)$
        +appendLine(String path, String line)$
        +split(String line)$ String[]
    }
    class InputReader {
        -Scanner scanner
        +readInt(String prompt, int min, int max) int
        +readText(String prompt, int min, int max) String
        +readChoice(String prompt, String allowed) char
        +confirm(String prompt) boolean
    }
    class Menus {
        +pickModule(InputReader in, boolean allowBoth)$ String
        +pickTopic(QuestionBank bank, String module, InputReader in)$ String
        +printQuestion(Question q, boolean withAnswer)$
    }

    class User {
        <<abstract>>
        -String username
        -String pin
        -String nickname
        +checkPin(String typed) boolean
        +roleCode()* String
        +showMenu(App app, InputReader in)*
        +toFileLine()* String
    }
    class Student {
        -int coins
        -int xp
        -int hintLevel
        -int boostLeft
        -int streak
        +addCoins(int amount)
        +addXp(int amount)
        +useBoostAnswer() boolean
        +showMenu(App app, InputReader in)
    }
    class Admin {
        +showMenu(App app, InputReader in)
    }
    class UserManager {
        -User[] users
        -int count
        -String[] tokens
        +register(String username, String pin, String nickname) Student
        +login(String username, String pin) User
        +find(String username) User
        +students() Student[]
        +startSession(User u) String
        +findSession(String token) User
        +save()
    }

    class Question {
        -String id
        -String topic
        -String difficulty
        -int answer
        -String[] options
        -String[] why
        +isCorrect(int pick) boolean
        +fromLine(String line)$ Question
        +plain(String html)$ String
    }
    class QuestionBank {
        -Question[] items
        -int count
        +find(String id) Question
        +add(Question q)
        +delete(String id)
        +filter(String module, String topic) Question[]
        +topics(String module) String[]
    }
    class Attempt {
        -String username
        -String questionId
        -int pick
        -boolean correct
    }
    class QuizService {
        -Attempt[] attempts
        -int count
        +grade(Student s, String qid, int pick, boolean hint, boolean keepStreak) GradeResult
        +mistakes(String username) Question[]
        +hasCorrect(String username, String qid) boolean
    }
    class GradeResult {
        -boolean correct
        -int coins
        -int xp
        -boolean levelUp
        -String gift
        +describeReward() String
    }
    class LessonService {
        -String[] conceptIds
        -String[] doneUser
        -int doneCount
        +complete(Student s, String module, String conceptId) GradeResult
        +doneCount(String username) int
    }
    class ReportService {
        +leaderboard(Student[] students) String[]
        +classResults(Student[] students) String[]
    }

    class ShopItem {
        <<abstract>>
        -String id
        -String name
        -int price
        -int minLevel
        -int stockLimit
        -int value
        +use(Student s)* String
        +describe()* String
        +typeCode()* String
        +isConsumable() boolean
        +checkCanBuy(int level, int lessonsDone)
        +fromLine(String line)$ ShopItem
    }
    class HintItem {
        +use(Student s) String
        +describe() String
        +optionsToRemove(Question q, int hintLevel) int[]
    }
    class HintUpgradeItem {
        +use(Student s) String
        +describe() String
        +isConsumable() boolean
    }
    class FleeItem {
        +use(Student s) String
        +describe() String
    }
    class BoostItem {
        +use(Student s) String
        +describe() String
    }
    class TutorItem {
        +use(Student s) String
        +describe() String
        +isConsumable() boolean
        +checkCanBuy(int level, int lessonsDone)
    }
    class Shop {
        -ShopItem[] items
        -int count
        +priceFor(ShopItem item, Student s) int
        +checkPurchase(Student s, ShopItem item, int lessonsDone)
        +buy(Student s, String itemId, int lessonsDone) String
        +useItem(Student s, String itemId) String
        +hasTutor(Student s) boolean
    }
    class Inventory {
        -String[] owners
        -String[] itemIds
        -int[] quantities
        -int count
        +count(String username, String itemId) int
        +add(String username, String itemId, int amount)
        +take(String username, String itemId, String itemName)
        +grantPerks(String username, GameRules rules, int before, int after) String
    }
    class GameRules {
        -int[] levelXp
        -String[] levelTitle
        +levelFor(int xp) int
        +titleFor(int level) String
        +discountFor(int level) int
        +coinsFor(int difficulty) int
    }
    class Leaderboard {
        +ranked(Student[] students)$ Student[]
        +top(Student[] ranked, int n)$ Student[]
        +rankOf(Student[] ranked, Student s)$ int
    }

    class WebServer {
        -App app
        +start(App app, Config config)$ WebServer
        +handle(HttpExchange ex)
    }
    class ApiHandler {
        -App app
        +handle(HttpExchange ex)
    }
    class Json {
        +escape(String text)$ String
        +field(String key, String value)$ String
        +get(String json, String key)$ String
        +getInt(String json, String key, int defaultValue)$ int
    }
    class AIHelper {
        -String apiKey
        -String apiUrl
        -String model
        +ask(String prompt) String
        +replyText(String json)$ String
        +tidy(String text, int maxWords)$ String
    }
    class MistakeExplainer {
        +explain(Question q, int pick) AiReply
    }
    class TutorChat {
        +topics() String[]
        +ask(String topic, String question) AiReply
    }
    class AiReply {
        -String text
        -boolean fromAi
        +source() String
    }
    class AiLog {
        +write(String feature, String ref, String text)
    }

    User <|-- Student
    User <|-- Admin
    ShopItem <|-- HintItem
    ShopItem <|-- HintUpgradeItem
    ShopItem <|-- FleeItem
    ShopItem <|-- BoostItem
    ShopItem <|-- TutorItem

    Main --> App
    Main --> WebServer
    App *-- UserManager
    App *-- QuestionBank
    App *-- QuizService
    App *-- Shop
    App *-- LessonService
    App *-- ReportService
    App *-- GameRules
    App *-- MistakeExplainer
    App *-- TutorChat
    UserManager o-- "0..*" User
    QuestionBank o-- "0..*" Question
    QuizService o-- "0..*" Attempt
    QuizService ..> GradeResult
    QuizService --> Inventory
    LessonService --> Inventory
    Shop o-- "0..*" ShopItem
    Shop *-- Inventory
    Shop --> GameRules
    ReportService ..> Leaderboard
    Leaderboard ..> Student
    WebServer --> ApiHandler
    ApiHandler --> App
    ApiHandler ..> Json
    MistakeExplainer --> AIHelper
    MistakeExplainer --> AiLog
    TutorChat --> AIHelper
    TutorChat --> AiLog
    TutorChat --> QuestionBank
    MistakeExplainer ..> AiReply
    TutorChat ..> AiReply
    AIHelper ..> Config
    User ..> InputReader
    Student ..> Menus
```

## 2. Exceptions

```mermaid
classDiagram
    direction TB

    class Exception
    class GameException
    class InsufficientCoinsException
    class LevelTooLowException
    class ItemLockedException
    class ItemLimitReachedException
    class ItemNotOwnedException
    class InvalidInputException
    class InvalidNicknameException
    class LoginFailedException
    class QuestionNotFoundException
    class AIServiceException
    class ApiException {
        -int status
        +getStatus() int
    }

    Exception <|-- GameException
    GameException <|-- InsufficientCoinsException
    GameException <|-- LevelTooLowException
    GameException <|-- ItemLockedException
    GameException <|-- ItemLimitReachedException
    GameException <|-- ItemNotOwnedException
    Exception <|-- InvalidInputException
    Exception <|-- InvalidNicknameException
    Exception <|-- LoginFailedException
    Exception <|-- QuestionNotFoundException
    Exception <|-- AIServiceException
    Exception <|-- ApiException
```

Not drawn: `SelfTest` (it uses every class to check the rules) and `TextFile`'s links (every class that loads or saves data uses it).
