import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import IMAGES from "../../../assets/images";
import { TipCard, SidebarTabs, ContentSection, RayptoSmart, RecogniseSigns, FAQ, SelfExclusion, GamblingLimits } from "./components";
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

const DepositLimitsContent = () => (
    <>
        <ContentSection title="Deposit Limits">
            <p className="responsible-gambling-section-content">
                Control your spending by setting deposit limits. These limits help ensure you don't spend more than you intend to.
            </p>
            <div className="deposit-limits-form">
                <div className="limit-option">
                    <h4>Daily Deposit Limit</h4>
                    <p>Maximum amount you can deposit in 24 hours.</p>
                </div>
                <div className="limit-option">
                    <h4>Weekly Deposit Limit</h4>
                    <p>Maximum amount you can deposit in 7 days.</p>
                </div>
                <div className="limit-option">
                    <h4>Monthly Deposit Limit</h4>
                    <p>Maximum amount you can deposit in 30 days.</p>
                </div>
            </div>
        </ContentSection>
    </>
);

const SelfAssessmentContent = () => (
    <>
        <ContentSection title="Self-Assessment">
            <p className="responsible-gambling-section-content">
                Take our self-assessment test to evaluate your gambling habits and identify if you may need support.
            </p>
            <div className="assessment-intro">
                <p>This questionnaire will help you understand your relationship with gambling. Answer honestly for the most accurate results.</p>
                <button className="btn-start-assessment">Start Assessment</button>
            </div>
        </ContentSection>
    </>
);

const BudgetCalculatorContent = () => (
    <>
        <ContentSection title="Budget Calculator">
            <p className="responsible-gambling-section-content">
                Use our budget calculator to determine how much you can afford to spend on entertainment, including gambling.
            </p>
            <div className="calculator-info">
                <p>Enter your monthly income and expenses to calculate your disposable income for entertainment.</p>
                <button className="btn-use-calculator">Open Budget Calculator</button>
            </div>
        </ContentSection>
    </>
);

// Map tab IDs to their content components
const TAB_CONTENT_MAP = {
    "raypto-smart": RayptoSmart,
    "recognise-signs": RecogniseSigns,
    "faq": FAQ,
    "self-exclusion": SelfExclusion,
    "gambling-limits": GamblingLimits,
    "deposit-limits": DepositLimitsContent,
    "self-assessment": SelfAssessmentContent,
    "budget-calculator": BudgetCalculatorContent,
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
