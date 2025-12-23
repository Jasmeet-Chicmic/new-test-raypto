import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import IMAGES from "../../../assets/images";
import { TipCard, SidebarTabs, ContentSection, RayptoSmart, RecogniseSigns, FAQ, SelfExclusion, GamblingLimits, DepositLimits, SelfAssessment, BudgetCalculator } from "./components";
import {
    RESPONSIBLE_GAMBLING_TABS,
    GAMBLING_TIPS,
    RESPONSIBLE_GAMBLING_CONTENT,
    DEFAULT_TAB_ID,
} from "../../../assets/MockData/responsibleGamblingData";
import "./ResponsibleGambling.css";

// Use the RayptoSmart component from components folder

// Use the RecogniseSigns component from components folder

// Use the FAQ component from components folder

// Use the SelfExclusion component from components folder

// Use the GamblingLimits component from components folder

// Use the DepositLimits component from components folder

// Use the SelfAssessment component from components folder

// Use the BudgetCalculator component from components folder

// Map tab IDs to their content components
const TAB_CONTENT_MAP = {
    "raypto-smart": RayptoSmart,
    "recognise-signs": RecogniseSigns,
    "faq": FAQ,
    "self-exclusion": SelfExclusion,
    "gambling-limits": GamblingLimits,
    "deposit-limits": DepositLimits,
    "self-assessment": SelfAssessment,
    "budget-calculator": BudgetCalculator,
};

const ResponsibleGambling = () => {
    const { tab } = useParams();
    const navigate = useNavigate();

    // Get the active tab from URL params, or use default
    const activeTab = tab || DEFAULT_TAB_ID;

    // Redirect to default tab if no tab is specified
    useEffect(() => {
        if (!tab) {
            navigate(`/responsible-gambling/${DEFAULT_TAB_ID}`, { replace: true });
        }
    }, [tab, navigate]);

    // Get the content component for the active tab
    const ContentComponent = TAB_CONTENT_MAP[activeTab] || RayptoSmart;

    return (
        <div className="responsible-gambling-page">
            <div className="custom-container">
                <h1 className="page-title">Responsible Gambling</h1>

                <div className="responsible-gambling-layout">
                    {/* Sidebar Tabs */}
                    <SidebarTabs
                        tabs={RESPONSIBLE_GAMBLING_TABS}
                        activeTab={activeTab}
                    />

                    {/* Main Content Area */}
                    <div className="responsible-gambling-content">
                        <ContentComponent />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ResponsibleGambling;
