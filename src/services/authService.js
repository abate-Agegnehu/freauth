import { userService } from "./userService";
import { storage } from "./storage";

export const authService = {
  login(email, password) {
    const user = userService.findByEmail(email);
    if (!user || user.password !== password) {
      throw new Error("Invalid email or password");
    }
    storage.setSession({ userId: user.id });
    return user;
  },

  register(data) {
    if (userService.findByEmail(data.email)) {
      throw new Error("Email already in use");
    }
    const created = userService.create(data);
    storage.setSession({ userId: created.id });
    return created;
  },

  logout() {
    storage.clearSession();
  },

  getCurrentUser() {
    const session = storage.getSession();
    if (!session) return null;
    return userService.getById(session.userId) || null;
  },
};
