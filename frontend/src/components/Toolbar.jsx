"use client";

import { useState } from "react";
import * as XLSX from "xlsx";

import {
    FaFileExport,
    FaColumns,
    FaPrint,
    FaRegCreditCard,
    FaThLarge,
    FaFileExcel,
    FaFileCode,
    FaFileAlt,
    FaDatabase,
} from "react-icons/fa";

import { IoChevronDown } from "react-icons/io5";

export default function Toolbar({
    users,
    visibleColumns,
    setVisibleColumns,
    onAddRecord,
    searchTerm,
    setSearchTerm,
    viewMode,
    setViewMode,
}) {

    const [showExportMenu, setShowExportMenu] = useState(false);
    const [showColumnMenu, setShowColumnMenu] = useState(false);

    const downloadFile = (content, fileName, type) => {
        const blob = new Blob([content], { type });

        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = fileName;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    const downloadCSV = () => {
        if (!users.length) {
            alert("No users available to export.");
            return;
        }

        const headers = ["ID", "Username", "Full Name", "Role", "Active"];

        const rows = users.map(user => [
            user.id,
            user.username,
            user.fullName,
            user.role,
            user.active ? "Yes" : "No",
        ]);

        const csv = [
            headers.join(","),
            ...rows.map(row => row.join(","))
        ].join("\n");

        downloadFile(csv, "users.csv", "text/csv;charset=utf-8;");
    };

    const downloadJSON = () => {
        if (!users.length) {
            alert("No users available to export.");
            return;
        }

        downloadFile(
            JSON.stringify(users, null, 2),
            "users.json",
            "application/json"
        );
    };

    const downloadTXT = () => {
        if (!users.length) {
            alert("No users available to export.");
            return;
        }

        const txt = users
            .map(user =>
                `ID: ${user.id}
Username: ${user.username}
Full Name: ${user.fullName}
Role: ${user.role}
Active: ${user.active ? "Yes" : "No"}`
            )
            .join("\n\n");

        downloadFile(txt, "users.txt", "text/plain");
    };

    const downloadXML = () => {
        if (!users.length) {
            alert("No users available to export.");
            return;
        }

        let xml = `<?xml version="1.0" encoding="UTF-8"?>\n<users>\n`;

        users.forEach(user => {
            xml += `
  <user>
    <id>${user.id}</id>
    <username>${user.username}</username>
    <fullName>${user.fullName}</fullName>
    <role>${user.role}</role>
    <active>${user.active}</active>
  </user>`;
        });

        xml += "\n</users>";

        downloadFile(xml, "users.xml", "application/xml");
    };

    const downloadSQL = () => {
        if (!users.length) {
            alert("No users available to export.");
            return;
        }

        const sql = users.map(user =>
            `INSERT INTO users (id, username, fullName, role, active)
VALUES (${user.id}, '${user.username}', '${user.fullName}', '${user.role}', ${user.active});`
        ).join("\n\n");

        downloadFile(sql, "users.sql", "text/plain");
    };

    const downloadExcel = () => {
        if (!users.length) {
            alert("No users available to export.");
            return;
        }

        const worksheet = XLSX.utils.json_to_sheet(users);

        const workbook = XLSX.utils.book_new();

        XLSX.utils.book_append_sheet(workbook, worksheet, "Users");

        XLSX.writeFile(workbook, "users.xlsx");
    }; return (
        <div className="toolbar">


            {/* Add Record */}

            <button
                className="add-btn"
                onClick={onAddRecord}
            >
                + Add Record
            </button>

            {/* Export */}

            <div className="toolbar-dropdown">

                <button
                    className="toolbar-btn"
                    onClick={() => {
                        setShowExportMenu(!showExportMenu);
                        setShowColumnMenu(false);
                    }}
                >
                    <FaFileExport />
                    Export
                    <IoChevronDown className="dropdown-arrow" />
                </button>

                {showExportMenu && (
                    <div className="dropdown-menu">

                        <button onClick={downloadExcel}>
                            <FaFileExcel className="dropdown-icon" />
                            Excel
                        </button>

                        <button onClick={downloadCSV}>
                            <FaFileAlt className="dropdown-icon" />
                            CSV
                        </button>

                        <button onClick={downloadJSON}>
                            <FaFileCode className="dropdown-icon" />
                            JSON
                        </button>

                        <button onClick={downloadXML}>
                            <FaFileCode className="dropdown-icon" />
                            XML
                        </button>

                        <button onClick={downloadTXT}>
                            <FaFileAlt className="dropdown-icon" />
                            TXT
                        </button>

                        <button onClick={downloadSQL}>
                            <FaDatabase className="dropdown-icon" />
                            SQL
                        </button>

                    </div>
                )}

            </div>

            {/* Columns */}

            <div className="toolbar-dropdown">

                <button
                    className="toolbar-btn"
                    onClick={() => {
                        setShowColumnMenu(!showColumnMenu);
                        setShowExportMenu(false);
                    }}
                >
                    <FaColumns />
                    Columns
                    <IoChevronDown className="dropdown-arrow" />
                </button>

                {showColumnMenu && (
                    <div className="dropdown-menu">

                        <label className="column-option">
                            <input
                                type="checkbox"
                                checked={visibleColumns.id}
                                onChange={() =>
                                    setVisibleColumns({
                                        ...visibleColumns,
                                        id: !visibleColumns.id,
                                    })
                                }
                            />
                            ID
                        </label>

                        <label className="column-option">
                            <input
                                type="checkbox"
                                checked={visibleColumns.username}
                                onChange={() =>
                                    setVisibleColumns({
                                        ...visibleColumns,
                                        username: !visibleColumns.username,
                                    })
                                }
                            />
                            Username
                        </label>

                        <label className="column-option">
                            <input
                                type="checkbox"
                                checked={visibleColumns.fullName}
                                onChange={() =>
                                    setVisibleColumns({
                                        ...visibleColumns,
                                        fullName: !visibleColumns.fullName,
                                    })
                                }
                            />
                            Full Name
                        </label>

                        <label className="column-option">
                            <input
                                type="checkbox"
                                checked={visibleColumns.role}
                                onChange={() =>
                                    setVisibleColumns({
                                        ...visibleColumns,
                                        role: !visibleColumns.role,
                                    })
                                }
                            />
                            Role
                        </label>

                        <label className="column-option">
                            <input
                                type="checkbox"
                                checked={visibleColumns.active}
                                onChange={() =>
                                    setVisibleColumns({
                                        ...visibleColumns,
                                        active: !visibleColumns.active,
                                    })
                                }
                            />
                            Active
                        </label>

                    </div>
                )}

            </div>

            {/* Right Side */}


            {/* Print */}

            <button
                className="toolbar-btn"
                onClick={() => window.print()}
            >
                <FaPrint />
                Print
            </button>

            {/* Card View */}

            <button
                className="toolbar-btn"
                onClick={() =>
                    setViewMode(
                        viewMode === "table" ? "card" : "table"
                    )
                }
            >
                <FaRegCreditCard />
                {viewMode === "table" ? "Card View" : "Table View"}
            </button>

            {/* Grid */}

            <button
                className="toolbar-btn"
                onClick={() => setViewMode("grid")}
            >
                <FaThLarge />
                Grid
            </button>

            {/* Search */}

            <input
                type="text"
                className="search-input"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

        </div>

    );
}