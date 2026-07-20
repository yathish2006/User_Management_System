"use client";

import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import Toolbar from "../components/Toolbar";
import UserTable from "../components/UserTable";
import AddUserDrawer from "../components/AddUserDrawer";
import Pagination from "../components/Pagination";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [showDrawer, setShowDrawer] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  // NEW
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({
    key: null,
    direction: "asc",
  });
  const [visibleColumns, setVisibleColumns] = useState({
    id: true,
    username: true,
    fullName: true,
    role: true,
    active: true,
  });
  const [viewMode, setViewMode] = useState("table");

  const usersPerPage = 5;
  useEffect(() => {
  fetchUsers();
}, []);

const fetchUsers = async () => {
  try {
    const response = await api.get("/users/");

    const formattedUsers = response.data.map((user) => ({
      id: user.id,
      username: user.username,
      fullName: user.full_name,
      role: user.role,
      active: user.active,
    }));

    setUsers(formattedUsers);
  } catch (error) {
    console.error("Error fetching users:", error);
  }
};

  const filteredUsers = users.filter((user) =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.fullName.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig.key) return 0;

    let valueA = a[sortConfig.key];
    let valueB = b[sortConfig.key];

    if (typeof valueA === "string") valueA = valueA.toLowerCase();
    if (typeof valueB === "string") valueB = valueB.toLowerCase();

    if (valueA < valueB) {
      return sortConfig.direction === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return sortConfig.direction === "asc" ? 1 : -1;
    }

    return 0;
  });

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = sortedUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
  );

  return (
    <>
      <Navbar />

      <PageHeader
        onAddRecord={() => {
          setEditingUser(null);
          setShowDrawer(true);
        }}
      />

      <Toolbar
        users={users}
        visibleColumns={visibleColumns}
        setVisibleColumns={setVisibleColumns}
        onAddRecord={() => {
          setEditingUser(null);
          setShowDrawer(true);
        }}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        viewMode={viewMode}
        setViewMode={setViewMode}
      />

      <UserTable
        users={currentUsers}
        visibleColumns={visibleColumns}
        sortConfig={sortConfig}
        setSortConfig={setSortConfig}
        viewMode={viewMode}
        setUsers={setUsers}
        allUsers={users}
        onEdit={(user) => {
          setEditingUser(user);
          setShowDrawer(true);
        }}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
        totalUsers={filteredUsers.length}
        usersPerPage={usersPerPage}
      />

      {showDrawer && (
        <AddUserDrawer
          users={users}
          setUsers={setUsers}
          editingUser={editingUser}
          onClose={() => setShowDrawer(false)}
        />
      )}
    </>
  );
}