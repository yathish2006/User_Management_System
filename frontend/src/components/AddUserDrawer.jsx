"use client";

import { useState, useEffect } from "react";
import api from "../services/api";
export default function AddUserDrawer({
  users,
  setUsers,
  editingUser,
  onClose,
}) {
  const [username, setUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState("Admin");
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (editingUser) {
     setUsername(editingUser.username || "");
setFullName(editingUser.fullName || "");
setRole(editingUser.role || "Admin");
setActive(editingUser.active ?? true);;
    } else {
      setUsername("");
      setFullName("");
      setRole("Admin");
      setActive(true);
    }
  }, [editingUser]);

  const handleSave = async () => {
    if (!username.trim() || !fullName.trim()) {
      alert("Please fill all required fields.");
      return;
    }
    const usernameExists = users.some(
      (user) =>
        user.username.toLowerCase() === username.trim().toLowerCase() &&
        user.id !== editingUser?.id
    );

    if (usernameExists) {
      alert("Username already exists.");
      return;
    }
    if (editingUser) {
      const response = await api.put(`/users/${editingUser.id}`, {
        username,
        full_name: fullName,
        role,
        active,
      });

      setUsers(
  users.map((user) =>
    user.id === editingUser.id
      ? {
          id: response.data.id,
          username: response.data.username,
          fullName: response.data.full_name,
          role: response.data.role,
          active: response.data.active,
        }
      : user
  )
);
} else {
      const response = await api.post("/users/", {
        username,
        full_name: fullName,
        role,
        active,
      });

setUsers([
  ...users,
  {
    id: response.data.id,
    username: response.data.username,
    fullName: response.data.full_name,
    role: response.data.role,
    active: response.data.active,
  },
]);    }

    onClose();
  };

  return (
    <div className="drawer-overlay">
      <div className="drawer">

        <div className="drawer-header">
          <h2>{editingUser ? "Edit User" : "Add User"}</h2>

          <button
            className="close-btn"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className="drawer-body">

          <div className="form-group">
            <label>Username *</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Full Name *</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option>Admin</option>
              <option>Editor</option>
              <option>User</option>
            </select>
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />
            <label>Active</label>
          </div>

        </div>

        <div className="drawer-footer">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="save-btn"
            onClick={handleSave}
          >
            Save
          </button>

        </div>

      </div>
    </div>
  );
}