const USERS_KEY = "app_users";
const SESSION_KEY = "app_session";

export const storage = {
  getUsers() {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  },
  setUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },
  getSession() {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  },
  setSession(session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  },
  clearSession() {
    localStorage.removeItem(SESSION_KEY);
  },
  ensureSeed(seed) {
    if (!localStorage.getItem(USERS_KEY)) {
      localStorage.setItem(USERS_KEY, JSON.stringify(seed));
    }
  },
};

export { USERS_KEY, SESSION_KEY };
