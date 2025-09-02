import { storage } from "./storage";

function nextId(users) {
  return users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
}

export const userService = {
  getAll() {
    return storage.getUsers();
  },

  getById(id) {
    return storage.getUsers().find((u) => u.id === id);
  },

  create(user) {
    const users = storage.getUsers();
    const newUser = { ...user, id: nextId(users) };
    users.push(newUser);
    storage.setUsers(users);
    return newUser;
  },

  update(id, patch) {
    const users = storage.getUsers();
    const idx = users.findIndex((u) => u.id === id);
    if (idx === -1) throw new Error("User not found");
    const updated = { ...users[idx], ...patch };
    users[idx] = updated;
    storage.setUsers(users);
    return updated;
  },

  remove(id) {
    const users = storage.getUsers().filter((u) => u.id !== id);
    storage.setUsers(users);
  },

  findByEmail(email) {
    return storage.getUsers().find((u) => u.email === email);
  },
};
