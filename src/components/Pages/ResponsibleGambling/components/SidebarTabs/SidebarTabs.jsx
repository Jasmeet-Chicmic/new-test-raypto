import React from "react";
import { Link } from "react-router-dom";
import "./SidebarTabs.css";

const SidebarTabs = ({ tabs, activeTab }) => {
    return (
        <div className="responsible-gambling-sidebar p-4 max-w-[360px]">
            {tabs.map((tab) => (
                <Link
                    key={tab.id}
                    to={tab.path}
                    className={`responsible-gambling-tab ${activeTab === tab.id ? "active" : ""}`}
                >
                    {tab.label}
                </Link>
            ))}
        </div>
    );
};

export default SidebarTabs;
