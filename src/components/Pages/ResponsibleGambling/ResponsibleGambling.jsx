import React, { useState } from "react";
import IMAGES from "../../../assets/images";
import { TipCard, SidebarTabs, ContentSection } from "./components";
import {
    RESPONSIBLE_GAMBLING_TABS,
    GAMBLING_TIPS,
    RESPONSIBLE_GAMBLING_CONTENT,
} from "../../../assets/MockData/responsibleGamblingData";
import "./ResponsibleGambling.css";

const ResponsibleGambling = () => {
    const [activeTab, setActiveTab] = useState(RESPONSIBLE_GAMBLING_TABS[0].id);

    return (
        <div className="responsible-gambling-page">
            <div className="custom-container">
                <h1 className="page-title">Responsible Gambling</h1>

                <div className="responsible-gambling-layout">
                    {/* Sidebar Tabs */}
                    <SidebarTabs
                        tabs={RESPONSIBLE_GAMBLING_TABS}
                        activeTab={activeTab}
                        onTabChange={setActiveTab}
                    />

                    {/* Main Content Area */}
                    <div className="responsible-gambling-content">
                        {/* Logo */}
                        <div className="responsible-gambling-logo">
                            <img src={IMAGES.fullLogo} alt="Raypto Logo" />
                        </div>

                        {/* Mission Statement */}
                        <ContentSection title={RESPONSIBLE_GAMBLING_CONTENT.missionStatement.title}>
                            {RESPONSIBLE_GAMBLING_CONTENT.missionStatement.paragraphs.map(
                                (paragraph, index) => (
                                    <p
                                        key={index}
                                        className="responsible-gambling-section-content"
                                    >
                                        {paragraph}
                                    </p>
                                )
                            )}
                        </ContentSection>

                        {/* Tips Section */}
                        <ContentSection title={RESPONSIBLE_GAMBLING_CONTENT.tipsTitle}>
                            <div className="responsible-gambling-tips-grid">
                                {GAMBLING_TIPS.map((tip) => (
                                    <TipCard key={tip.id} tip={tip} />
                                ))}
                            </div>
                        </ContentSection>

                        {/* House Advantage Section */}
                        <div className="responsible-gambling-info-section">
                            <h4 className="responsible-gambling-info-title">
                                {RESPONSIBLE_GAMBLING_CONTENT.houseAdvantage.title}
                            </h4>
                            <p className="responsible-gambling-info-content">
                                {RESPONSIBLE_GAMBLING_CONTENT.houseAdvantage.content}
                            </p>
                        </div>

                        {/* Randomness Section */}
                        <div className="responsible-gambling-info-section">
                            <h4 className="responsible-gambling-info-title">
                                {RESPONSIBLE_GAMBLING_CONTENT.randomness.title}
                            </h4>
                            <p className="responsible-gambling-info-content">
                                {RESPONSIBLE_GAMBLING_CONTENT.randomness.content}
                            </p>
                        </div>

                        {/* Independent Outcomes Section */}
                        <div className="responsible-gambling-info-section">
                            <h4 className="responsible-gambling-info-title">
                                {RESPONSIBLE_GAMBLING_CONTENT.independentOutcomes.title}
                            </h4>
                            <p className="responsible-gambling-info-content">
                                {RESPONSIBLE_GAMBLING_CONTENT.independentOutcomes.content}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResponsibleGambling;
