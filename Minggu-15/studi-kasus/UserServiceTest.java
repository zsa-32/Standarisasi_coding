public class UserServiceTest {
    public static void main(String[] args) {
        UserService original = new UserService();
        UserServiceRefactored refactored = new UserServiceRefactored();
        String[][] cases = {
            {"admin", "19", "true", "super", "Admin Super: Rani"},
            {"admin", "19", "true", "ordinary", "Admin: Rani"},
            {"admin", "19", "false", "super", "Inactive Admin"},
            {"admin", "18", "true", "super", "Too young"},
            {"user", "19", "true", "ordinary", "User: Rani"},
            {"user", "18", "false", "ordinary", "Young User"},
            {"guest", "24", "true", "none", "Unknown"}
        };
        for (String[] test : cases) {
            int age = Integer.parseInt(test[1]);
            boolean active = Boolean.parseBoolean(test[2]);
            String before = original.processUser(test[0], "Rani", age, "example@invalid", active, test[3], 1);
            String after = refactored.processUser(test[0], "Rani", age, "example@invalid", active, test[3], 1);
            if (!test[4].equals(before) || !before.equals(after)) {
                throw new AssertionError(java.util.Arrays.toString(test) + " -> " + before + " / " + after);
            }
            System.out.println("PASS " + test[0] + " umur " + age + " -> " + after);
        }
        System.out.println(cases.length + " skenario lulus");
    }
}
