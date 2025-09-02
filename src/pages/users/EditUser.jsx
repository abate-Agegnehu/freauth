import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { users as mockUsers } from "../../mock/users";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [users, setUsers] = useState(mockUsers);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });

  useEffect(() => {
    const existingUser = users.find((u) => u.id === parseInt(id));
    if (existingUser) {
      setForm({
        name: existingUser.name,
        email: existingUser.email,
        password: existingUser.password,
        role: existingUser.role,
      });
    }
  }, [id, users]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = (e) => {
    e.preventDefault();
    setUsers(users.map((u) => (u.id === parseInt(id) ? { ...u, ...form } : u)));
    navigate("/users");
  };

  const handleCancel = () => {
    navigate("/users");
  };

  return (
    <div>
      <h2>Edit User</h2>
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
