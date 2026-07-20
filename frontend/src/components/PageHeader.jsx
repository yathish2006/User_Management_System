import { FaPlus } from "react-icons/fa";
import { FiExternalLink, FiMaximize } from "react-icons/fi";

export default function PageHeader({ onAddRecord }) {

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            document.exitFullscreen();
        }
    }; return (
        <div className="page-header">
            <div className="header-top">

                <div className="header-left">
                    <h1>Users</h1>
                </div>

                <div className="header-right">

                    <button
                        className="add-btn"
                        onClick={onAddRecord}
                    >
                        <FaPlus />
                        <span>Add Record</span>
                    </button>

                    <button
                        className="icon-square"
                        onClick={() => window.open(window.location.href, "_blank")}
                        title="Open in New Tab"
                    >
                        <FiExternalLink />
                    </button>

                    <button
                        className="icon-square"
                        onClick={toggleFullscreen}
                        title="Fullscreen"
                    >
                        <FiMaximize />
                    </button>

                </div>

            </div>

            <p className="sub-heading">
                Manage application users
            </p>
        </div>
    );
}