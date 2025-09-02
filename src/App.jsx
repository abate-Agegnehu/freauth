import React, { useState } from "react";
import UserList from "./users/UserList";
import UserDetail from "./users/UserDetail";
import UserForm from "./users/UserForm";

function App() {
  const [view, setView] = useState("list"); // list | detail | form
  const [selectedUser, setSelectedUser] = useState(null);

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    setView("detail");
  };

  const handleAddUser = () => {
    setView("form");
  };

  const handleSaveUser = (user) => {
    console.log("New User:", user);
    setView("list");
  };

  return (
    <div>
      {view === "list" && (
        <UserList onSelectUser={handleSelectUser} onAddUser={handleAddUser} />
      )}
      {view === "detail" && (
        <UserDetail user={selectedUser} onBack={() => setView("list")} />
      )}
      {view === "form" && (
        <UserForm onSave={handleSaveUser} onCancel={() => setView("list")} />
      )}
    </div>
  );
}

export default App;
