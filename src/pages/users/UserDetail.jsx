import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { users as mockUsers } from "../../mock/users";

export default function UserDetail() {
  const { id } = useParams(); // get user ID from URL
  const navigate = useNavigate();

  const user = mockUsers.find((u) => u.id === parseInt(id));

  if (!user) return <p>No user selected.</p>;

  return (
    <div>
      <h2>User Detail</h2>
      <p>
        <strong>ID:</strong> {user.id}
      </p>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Role:</strong> {user.role}
      </p>
      <button onClick={() => navigate("/users")}>Back</button>
    </div>
  );
}
