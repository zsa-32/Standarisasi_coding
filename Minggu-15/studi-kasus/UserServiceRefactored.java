public class UserServiceRefactored {
    private static final int AGE_THRESHOLD = 18;
    private static final String SUPER_ROLE = "super";

    private record UserInput(String type, String name, int age, boolean active, String role) {}

    public String processUser(String type, String name, int age, String email,
                              boolean isActive, String role, int dept) {
        return process(new UserInput(type, name, age, isActive, role));
    }

    private String process(UserInput user) {
        return switch (user.type()) {
            case "admin" -> formatAdmin(user);
            case "user" -> formatRegularUser(user);
            default -> "Unknown";
        };
    }

    private String formatAdmin(UserInput user) {
        if (user.age() <= AGE_THRESHOLD) {
            return "Too young";
        }
        if (!user.active()) {
            return "Inactive Admin";
        }
        return user.role().equals(SUPER_ROLE) ? "Admin Super: " + user.name() : "Admin: " + user.name();
    }

    private String formatRegularUser(UserInput user) {
        return user.age() > AGE_THRESHOLD ? "User: " + user.name() : "Young User";
    }
}
