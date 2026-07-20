import { FaBell,FaUserCircle } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";
export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-left">
       <FaUserCircle className="avatar" />

        <div className="brand">
          User Management
        </div>

        <span className="arrow">⌄</span>
      </div>

      <div className="nav-right">
        <button className="icon-btn">
          <FaBell />
        </button>
        <FaUserCircle className="profile-img" />
        <span className="admin-name">Admin</span>

        <IoChevronDown className="arrow" />      </div>
    </nav>
  );
}