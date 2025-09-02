import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { users as mockUsers } from "../../mock/users";

export default function CreateUser() {
  const [users, setUsers] = useState(mockUsers);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    const id = Date.now();
    setUsers([...users, { ...form, id }]);
    navigate("/users");
  };

  const handleCancel = () => {
    navigate("/users");
  };

  return (
    <div>
      <h2>Create User</h2>
      <form onSubmit={handleSave}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <br />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <br />
        <select name="role" value={form.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        <br />
        <button type="submit">Save</button>
        <button type="button" onClick={handleCancel}>
          Cancel
        </button>
      </form>
    </div>
  );
}
