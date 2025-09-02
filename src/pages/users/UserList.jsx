import React, { useState } from "react";
import { users as mockUsers } from "../../mock/users";
import { useNavigate } from "react-router-dom";

export default function UserList() {
  const [users, setUsers] = useState(mockUsers);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers(users.filter((user) => user.id !== id));
    }
  };

  const handleEdit = (id) => {
    navigate(`/users/${id}/edit/`);
  };

  return (
    <div>
      <h2>User List</h2>
      <button onClick={() => navigate("/users/create")}>Add User</button>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.role}){" "}
            <button onClick={() => navigate(`/users/${user.id}`)}>View</button>{" "}
            <button onClick={() => handleEdit(user.id)}>Edit</button>{" "}
            <button onClick={() => handleDelete(user.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
