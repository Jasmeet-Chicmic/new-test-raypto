import React, {useEffect, useMemo} from "react";
import {useParams, useNavigate} from "react-router-dom";
import {useTranslation} from "react-i18next";
import IMAGES from "../../../assets/images";
import {
 TipCard,
 SidebarTabs,
 ContentSection,
 RayptoSmart,
 RecogniseSigns,
 FAQ,
 SelfExclusion,
 GamblingLimits,
 DepositLimits,
 SelfAssessment,
 BudgetCalculator,
} from "./components";
import {
 RESPONSIBLE_GAMBLING_TABS,
 DEFAULT_TAB_ID,
} from "../../../assets/MockData/responsibleGamblingData";
import "./ResponsibleGambling.css";

// Map tab IDs to their content components
const TAB_CONTENT_MAP = {
 "raypto-smart": RayptoSmart,
 "recognise-signs": RecogniseSigns,
 faq: FAQ,
 "self-exclusion": SelfExclusion,
 "gambling-limits": GamblingLimits,
 "deposit-limits": DepositLimits,
 "self-assessment": SelfAssessment,
 "budget-calculator": BudgetCalculator,
};

const ResponsibleGambling = () => {
 const {tab} = useParams();
 const navigate = useNavigate();
 const {t} = useTranslation();

 // Get the active tab from URL params, or use default
 const activeTab = tab || DEFAULT_TAB_ID;

 // Redirect to default tab if no tab is specified
 useEffect(() => {
  if (!tab) {
   navigate(`/responsible-gambling/${DEFAULT_TAB_ID}`, {replace: true});
  }
 }, [tab, navigate]);

 // Get the content component for the active tab
 const ContentComponent = TAB_CONTENT_MAP[activeTab] || RayptoSmart;

 // Translate tabs
 const translatedTabs = useMemo(() => {
  return RESPONSIBLE_GAMBLING_TABS.map((tab) => ({
   ...tab,
   label: t(tab.label),
  }));
 }, [t]);

 return (
  <div className="responsible-gambling-page">
   <div className="custom-container">
    <h1 className="page-title">{t("responsibleGambling.title")}</h1>

    <div className="responsible-gambling-layout">
     {/* Sidebar Tabs */}
     <SidebarTabs tabs={translatedTabs} activeTab={activeTab} />

     {/* Main Content Area */}
     <div className="responsible-gambling-content max-w-[100%] overflow-x-hidden">
      <ContentComponent />
     </div>
    </div>
   </div>
  </div>
 );
};

export default ResponsibleGambling;
