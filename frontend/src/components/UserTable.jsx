import { FaEdit, FaUserCircle } from "react-icons/fa";
import api from "../services/api";
import {
    RiDeleteBin6Line,
    RiDeleteBin6Fill,
} from "react-icons/ri";
export default function UserTable({
    users,
    allUsers,
    visibleColumns,
    sortConfig,
    setSortConfig,
    setUsers,
    viewMode,
    onEdit,
}) {
const handleDelete = async (id) => {
    try {
        await api.delete(`/users/${id}`);

        setUsers(
            allUsers.filter((user) => user.id !== id)
        );
    } catch (error) {
        console.error(error);
        alert("Failed to delete user.");
    }
};
    const toggleStatus = (id) => {

        setUsers(
            allUsers.map((user) =>
                user.id === id
                    ? {
                        ...user,
                        active: !user.active,
                    }
                    : user
            )
        );

    };

    const handleSort = (key) => {
        let direction = "asc";

        if (
            sortConfig.key === key &&
            sortConfig.direction === "asc"
        ) {
            direction = "desc";
        }

        setSortConfig({
            key,
            direction,
        });
    };

    if (viewMode === "card" || viewMode === "grid") {
        return (
            <div
                className={
                    viewMode === "grid"
                        ? "card-container grid-view"
                        : "card-container"
                }
            >                {users.length === 0 ? (
                <div className="empty-table">
                    No users found.
                </div>
            ) : (
                users.map((user) => (
                    <div className="user-card" key={user.id}>
                        <div className="user-card-body">

                            <h3>{user.fullName}</h3>

                            <p><strong>ID:</strong> {user.id}</p>

                            <p><strong>Username:</strong> {user.username}</p>

                            <p><strong>Role:</strong> {user.role}</p>

                            <p>
                                <strong>Status:</strong>{" "}
                                <span
                                    onClick={() => toggleStatus(user.id)}
                                    className={
                                        user.active
                                            ? "status-badge active"
                                            : "status-badge inactive"
                                    }
                                    style={{ cursor: "pointer" }}
                                >
                                    {user.active ? "✔ Active" : "✖ Inactive"}
                                </span>
                            </p>

                        </div>

                        <div className="card-footer">

                            <button
                                className="card-edit-btn"
                                onClick={() => onEdit(user)}
                            >
                                Edit
                            </button>

                            <button
                                className="card-delete-btn"
                                onClick={() => handleDelete(user.id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>
                ))
            )}
            </div>
        );
    }

    return (
        <div className="table-container">
            <table className="user-table">

                <thead>
                    <tr>

                        {visibleColumns.id && (
                            <th onClick={() => handleSort("id")}>
                                ID {sortConfig.key === "id" && (sortConfig.direction === "asc" ? "▲" : "▼")}
                            </th>
                        )}

                        {visibleColumns.username && (
                            <th onClick={() => handleSort("username")}>
                                Username {sortConfig.key === "username" && (sortConfig.direction === "asc" ? "▲" : "▼")}
                            </th>
                        )}

                        {visibleColumns.fullName && (
                            <th onClick={() => handleSort("fullName")}>
                                Full Name {sortConfig.key === "fullName" && (sortConfig.direction === "asc" ? "▲" : "▼")}
                            </th>
                        )}

                        {visibleColumns.role && (
                            <th onClick={() => handleSort("role")}>
                                Role {sortConfig.key === "role" && (sortConfig.direction === "asc" ? "▲" : "▼")}
                            </th>
                        )}

                        {visibleColumns.active && (
                            <th onClick={() => handleSort("active")}>
                                Active {sortConfig.key === "active" && (sortConfig.direction === "asc" ? "▲" : "▼")}
                            </th>
                        )}

                        <th>Actions</th>

                    </tr>
                </thead>

                <tbody>

                    {users.length === 0 ? (
                        <tr>
                            <td colSpan="6" className="empty-table">
                                No users found.
                            </td>
                        </tr>
                    ) : (
                        users.map((user) => (
                            <tr key={user.id}>
                                {visibleColumns.id && <td>{user.id}</td>}

                                {visibleColumns.username && (
                                    <td>
                                        <div className="username-cell">
                                            <FaUserCircle className="user-avatar" />
                                            <span>{user.username}</span>
                                        </div>
                                    </td>
                                )}

                                {visibleColumns.fullName && <td>{user.fullName}</td>}

                                {visibleColumns.role && <td>{user.role}</td>}

                                {visibleColumns.active && (
                                    <td>
                                        <div
                                            className="status-toggle"
                                            onClick={() => toggleStatus(user.id)}
                                        >
                                            <span
                                                className={
                                                    user.active
                                                        ? "status-icon active"
                                                        : "status-icon inactive"
                                                }
                                            >
                                                ✓
                                            </span>

                                            <span
                                                className={
                                                    user.active
                                                        ? "status-text active"
                                                        : "status-text inactive"
                                                }
                                            >
                                                {user.active ? "Active" : "Inactive"}
                                            </span>
                                        </div>
                                    </td>
                                )}

                                <td className="action-buttons">
                                    <button
                                        className="edit-btn"
                                        onClick={() => onEdit(user)}
                                    >
                                        <FaEdit />
                                    </button>

                                    <button className="delete-outline-btn">
                                        <RiDeleteBin6Line />
                                    </button>

                                    <button
                                        className="delete-fill-btn"
                                        onClick={() => handleDelete(user.id)}
                                    >
                                        <RiDeleteBin6Fill />
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}

                </tbody>

            </table>
        </div>
    );
}