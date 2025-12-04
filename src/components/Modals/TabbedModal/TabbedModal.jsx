import React, { useState } from "react";
import Modal from "../Modal";
import CloseButtonModal from "../CloseButtonModal";
import { StyledTabbedModal } from "./styles";

const TabbedModal = ({ isOpen, onClose, tabs, defaultTab = 0 }) => {
    const [activeTab, setActiveTab] = useState(defaultTab);

    return (
        <Modal isOpen={isOpen} onClose={onClose} maxWidth={600}>
            <StyledTabbedModal>
                <CloseButtonModal onClick={onClose} />

                <div className="tabbed-modal-content">
                    {/* Tabs Header */}
                    <div className="tabs-header">
                        {tabs.map((tab, index) => (
                            <button
                                key={index}
                                className={`tab-button ${activeTab === index ? "active" : ""}`}
                                onClick={() => setActiveTab(index)}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Tab Content */}
                    <div className="tab-content">
                        {tabs[activeTab]?.content}
                    </div>
                </div>
            </StyledTabbedModal>
        </Modal>
    );
};

export default TabbedModal;
