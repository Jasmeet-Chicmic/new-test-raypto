import React from "react";
import "./SidebarTabs.css";

const SidebarTabs = ({ tabs, activeTab, onTabChange }) => {
    return (
        <div className="responsible-gambling-sidebar">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`responsible-gambling-tab ${activeTab === tab.id ? "active" : ""
                        }`}
                    onClick={() => onTabChange(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
};

export default SidebarTabs;
