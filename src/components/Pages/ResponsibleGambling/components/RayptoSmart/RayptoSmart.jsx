import {useParams, Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import IMAGES from "../../../../../assets/images";
import {ContentSection} from "../index";
import "./RayptoSmart.css";

// Icons for the tips
const TipIcon1 = () => (
 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
  <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
 </svg>
);

const TipIcon2 = () => (
 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
 </svg>
);

const TipIcon3 = () => (
 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
  <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
 </svg>
);

const TipIcon4 = () => (
 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
 </svg>
);

const TipIcon5 = () => (
 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-1-4h2v2h-2v-2zm0-10h2v8h-2V6z" />
 </svg>
);

const TipIcon6 = () => (
 <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
 </svg>
);

const TipCard = ({tip}) => (
 <div className="raypto-smart-tip-card">
  <div
   className="tip-icon"
   // style={{ backgroundColor: tip.color }}
  >
   {tip.icon}
  </div>
  <div className="tip-content">
   <p className="tip-description">{tip.description}</p>
  </div>
 </div>
);

const RayptoSmart = () => {
 const {t} = useTranslation();

 // Tips data
 const RAYPTO_SMART_TIPS = [
  {
   id: 1,
   icon: <TipIcon1 />,
   title: t("responsibleGambling.rayptoSmart.tips.tip1.title"),
   description: t("responsibleGambling.rayptoSmart.tips.tip1.description"),
   color: "#2196F3",
  },
  {
   id: 2,
   icon: <TipIcon2 />,
   title: t("responsibleGambling.rayptoSmart.tips.tip2.title"),
   description: t("responsibleGambling.rayptoSmart.tips.tip2.description"),
   color: "#4CAF50",
  },
  {
   id: 3,
   icon: <TipIcon3 />,
   title: t("responsibleGambling.rayptoSmart.tips.tip3.title"),
   description: t("responsibleGambling.rayptoSmart.tips.tip3.description"),
   color: "#FF9800",
  },
  {
   id: 4,
   icon: <TipIcon4 />,
   title: t("responsibleGambling.rayptoSmart.tips.tip4.title"),
   description: t("responsibleGambling.rayptoSmart.tips.tip4.description"),
   color: "#03A9F4",
  },
  {
   id: 5,
   icon: <TipIcon5 />,
   title: t("responsibleGambling.rayptoSmart.tips.tip5.title"),
   description: t("responsibleGambling.rayptoSmart.tips.tip5.description"),
   color: "#607D8B",
  },
  {
   id: 6,
   icon: <TipIcon6 />,
   title: t("responsibleGambling.rayptoSmart.tips.tip6.title"),
   description: t("responsibleGambling.rayptoSmart.tips.tip6.description"),
   color: "#00BCD4",
  },
 ];

 return (
  <div className="raypto-smart-page">
   {/* Logo */}
   <div className="responsible-gambling-logo">
    <img src={IMAGES.fullLogo} alt="Raypto Logo" />
   </div>

   {/* Mission Statement */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.missionStatement")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.rayptoSmart.missionStatement.content")}
    </p>
   </section>

   {/* 6 Tips Section */}
   <section className="raypto-smart-section">
    <h2 className="section-title">{t("responsibleGambling.tipsTitle")}</h2>
    <div className="tips-grid">
     {RAYPTO_SMART_TIPS.map((tip) => (
      <TipCard key={tip.id} tip={tip} />
     ))}
    </div>
   </section>

   {/* Information Sections */}
   <section className="raypto-smart-section">
    <h3 className="info-title">{t("responsibleGambling.houseAdvantage")}</h3>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.info.houseAdvantage")}
    </p>
   </section>

   <section className="raypto-smart-section">
    <h3 className="info-title">{t("responsibleGambling.randomness")}</h3>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.info.randomness")}
    </p>
   </section>

   <section className="raypto-smart-section">
    <h3 className="info-title">
     {t("responsibleGambling.independentOutcomes")}
    </h3>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.info.independentOutcomes")}
    </p>
   </section>

   <section className="raypto-smart-section">
    <h3 className="info-title">
     {t("responsibleGambling.sections.oddsProbability")}
    </h3>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.info.oddsProbability")}
    </p>
   </section>

   {/* Introducing Our Responsible Gambling Tools */}
   <section className="raypto-smart-section tools-intro">
    <h2 className="section-title">
     {t("responsibleGambling.sections.introducingTools")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.rayptoSmart.toolsIntro.content")}
    </p>
    <p className="tagline">
     {t("responsibleGambling.rayptoSmart.toolsIntro.tagline")}
    </p>
   </section>

   {/* Gambling Limits */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.gamblingLimits")}
    </h2>

    <div className="limit-subsection">
     <h3 className="subsection-title">
      {t("responsibleGambling.rayptoSmart.gamblingLimits.lossLimits.title")}
     </h3>
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.gamblingLimits.lossLimits.content")}
     </p>
    </div>

    <div className="limit-subsection">
     <h3 className="subsection-title">
      {t("responsibleGambling.rayptoSmart.gamblingLimits.wagerLimits.title")}
     </h3>
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.gamblingLimits.wagerLimits.content")}
     </p>
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.gamblingLimits.wagerLimits.note")}
     </p>
    </div>
   </section>

   {/* Deposit Limits */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.depositLimits")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.depositLimits.intro")}
    </p>

    <div className="limit-subsection">
     <h3 className="subsection-title">
      {t("responsibleGambling.rayptoSmart.depositLimits.fiat.title")}
     </h3>
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.depositLimits.fiat.content")}
     </p>
     <p className="info-note">
      {t("responsibleGambling.rayptoSmart.depositLimits.fiat.note")}
     </p>
    </div>

    <div className="limit-subsection">
     <h3 className="subsection-title">
      {t("responsibleGambling.rayptoSmart.depositLimits.crypto.title")}
     </h3>
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.depositLimits.crypto.content")}
     </p>
    </div>
   </section>

   {/* How to Set a Deposit Limit */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.howToSetLimit")}
    </h2>
    <div className="steps-list">
     <p className="step-item">
      <strong>{t("common.step")} 1:</strong>{" "}
      <Link to="/responsible-gambling/deposit-limits" className="text-link">
       {t("responsibleGambling.rayptoSmart.howToSet.step1")}
      </Link>
     </p>
     <p className="step-item">
      <strong>{t("common.step")} 2:</strong>{" "}
      {t("responsibleGambling.rayptoSmart.howToSet.step2")}
     </p>
     <p className="step-item">
      <strong>{t("common.step")} 3:</strong>{" "}
      {t("responsibleGambling.rayptoSmart.howToSet.step3")}
     </p>
     <p className="step-item">
      <strong>{t("common.step")} 4:</strong>{" "}
      {t("responsibleGambling.rayptoSmart.howToSet.step4")}
     </p>
    </div>

    <div className="abilities-section">
     <p>{t("responsibleGambling.rayptoSmart.howToSet.abilities.title")}</p>
     <ul className="abilities-list">
      <li>{t("responsibleGambling.rayptoSmart.howToSet.abilities.item1")}</li>
      <li>{t("responsibleGambling.rayptoSmart.howToSet.abilities.item2")}</li>
      <li>{t("responsibleGambling.rayptoSmart.howToSet.abilities.item3")}</li>
      <li>{t("responsibleGambling.rayptoSmart.howToSet.abilities.item4")}</li>
     </ul>
    </div>

    <div className="note-section">
     <h4 className="note-title">
      {t("responsibleGambling.rayptoSmart.howToSet.coolingOffTitle")}
     </h4>
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.howToSet.coolingOff")}
     </p>
    </div>

    <div className="important-note">
     <p>{t("responsibleGambling.rayptoSmart.howToSet.importantNote")}</p>
    </div>
   </section>

   {/* Self-Exclusion */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.selfExclusion")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.selfExclusion.intro")}
    </p>

    <p className="info-content" style={{marginTop: "16px"}}>
     {t("responsibleGambling.rayptoSmart.selfExclusion.periodsTitle")}
    </p>
    <ul className="abilities-list">
     {t("responsibleGambling.rayptoSmart.selfExclusion.periods", {
      returnObjects: true,
     }).map((period, index) => (
      <li key={index}>{period}</li>
     ))}
    </ul>

    <p className="info-content" style={{marginTop: "16px"}}>
     {t("responsibleGambling.rayptoSmart.selfExclusion.indefiniteNote")}
    </p>

    <p className="info-content" style={{marginTop: "12px"}}>
     {t("responsibleGambling.rayptoSmart.selfExclusion.contactSupport")}
    </p>
   </section>

   {/* Break in Play */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.breakInPlay")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.breakInPlay.content")}
    </p>

    <p className="info-content" style={{marginTop: "16px"}}>
     {t("responsibleGambling.rayptoSmart.breakInPlay.periodsTitle")}
    </p>
    <ul className="abilities-list">
     {t("responsibleGambling.rayptoSmart.breakInPlay.periods", {
      returnObjects: true,
     }).map((period, index) => (
      <li key={index}>{period}</li>
     ))}
    </ul>

    <div className="note-section">
     <p className="info-content">
      {t("responsibleGambling.rayptoSmart.breakInPlay.note")}
     </p>
    </div>
   </section>

   {/* Applying a Self-Exclusion on your Account */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.applyingSelfExclusion")}
    </h2>
    <div className="steps-list">
     <p className="step-item">
      <strong>1.</strong>{" "}
      {t("responsibleGambling.rayptoSmart.applyingSelfExclusion.step1")}
     </p>
     <p className="step-item">
      <strong>2.</strong>{" "}
      {t("responsibleGambling.rayptoSmart.applyingSelfExclusion.step2")}
     </p>
     <p className="step-item">
      <strong>3.</strong>{" "}
      {t("responsibleGambling.rayptoSmart.applyingSelfExclusion.step3")}
     </p>
     <p className="step-item">
      <strong>4.</strong>{" "}
      {t("responsibleGambling.rayptoSmart.applyingSelfExclusion.step4")}
     </p>
     <p className="step-item">
      <strong>5.</strong>{" "}
      {t("responsibleGambling.rayptoSmart.applyingSelfExclusion.step5")}
     </p>
    </div>

    <div className="note-section" style={{marginTop: "24px"}}>
     <p className="info-content">
      <strong>{t("common.note")}:</strong>
     </p>
     <ul className="abilities-list">
      {t("responsibleGambling.rayptoSmart.applyingSelfExclusion.notes", {
       returnObjects: true,
      }).map((note, index) => (
       <li key={index}>{note}</li>
      ))}
     </ul>
    </div>
   </section>

   {/* Closing My Raypto Account */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.closingAccount")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.closingAccount.content")}
    </p>

    <p className="info-content" style={{marginTop: "12px"}}>
     {t("responsibleGambling.rayptoSmart.closingAccount.contact")}
    </p>

    <p className="info-content" style={{marginTop: "16px"}}>
     {t("responsibleGambling.rayptoSmart.closingAccount.prohibitions.title")}
    </p>
    <ul className="abilities-list">
     <li>
      {t("responsibleGambling.rayptoSmart.closingAccount.prohibitions.item1")}
     </li>
     <li>
      {t("responsibleGambling.rayptoSmart.closingAccount.prohibitions.item2")}
     </li>
    </ul>
   </section>

   {/* Reactivating Your Closed Account */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.reactivatingAccount")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.reactivatingAccount.content")}
    </p>

    <p className="info-content" style={{marginTop: "12px"}}>
     {t("responsibleGambling.rayptoSmart.reactivatingAccount.note")}
    </p>
   </section>

   {/* Help Organizations */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.helpOrganizations")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.helpOrgs.intro")}
    </p>

    {t("responsibleGambling.rayptoSmart.helpOrgs.orgs", {
     returnObjects: true,
    }).map((org, index) => (
     <div className="help-org" key={index}>
      <h3 className="subsection-title">{org.name}</h3>
      {org.content && <p className="info-content">{org.content}</p>}
      {org.website && (
       <p
        className="info-content"
        style={{marginTop: org.content ? "8px" : "0"}}
       >
        {t("common.website")}:{" "}
        <a
         href={org.website}
         target="_blank"
         rel="noopener noreferrer"
         className="text-link"
        >
         {org.website}
        </a>
       </p>
      )}
      {org.email && (
       <p className="info-content">
        {t("common.contact")}:{" "}
        <a href={`mailto:${org.email}`} className="text-link">
         {org.email}
        </a>
       </p>
      )}
      {org.tel && (
       <p className="info-content" style={{marginTop: "8px"}}>
        {t("common.tel")}:{" "}
        <a href={`tel:${org.tel.replace(/\s/g, "")}`} className="text-link">
         {org.tel}
        </a>
        {org.chat && (
         <>
          {" "}
          | {t("common.chat")}:{" "}
          <a
           href={org.chat}
           target="_blank"
           rel="noopener noreferrer"
           className="text-link"
          >
           {org.chat}
          </a>
         </>
        )}
       </p>
      )}
     </div>
    ))}
   </section>

   {/* Minors */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.minors")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.minors.content1")}
    </p>
    <p className="info-content" style={{marginTop: "12px"}}>
     {t("responsibleGambling.rayptoSmart.minors.content2")}
    </p>
    <p className="info-content" style={{marginTop: "12px"}}>
     {t("responsibleGambling.rayptoSmart.minors.content3")}
    </p>
   </section>

   {/* Tips for Parents */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.tipsForParents")}
    </h2>
    <ul className="abilities-list">
     {t("responsibleGambling.rayptoSmart.tipsForParents.tips", {
      returnObjects: true,
     }).map((tip, index) => (
      <li key={index}>{tip}</li>
     ))}
    </ul>
   </section>

   {/* Gambling Blocks */}
   <section className="raypto-smart-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.gamblingBlocks")}
    </h2>
    <p className="info-content">
     {t("responsibleGambling.rayptoSmart.gamblingBlocks.intro")}
    </p>

    {t("responsibleGambling.rayptoSmart.gamblingBlocks.blocks", {
     returnObjects: true,
    }).map((block, index) => (
     <div className="help-org" style={{marginTop: "24px"}} key={index}>
      <h3 className="subsection-title">{block.name}</h3>
      {block.content && <p className="info-content">{block.content}</p>}
      <p className="info-content" style={{marginTop: "8px"}}>
       {t("common.website")}:{" "}
       <a
        href={block.website}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link"
       >
        {block.website}
       </a>
      </p>
     </div>
    ))}

    <div style={{marginTop: "24px"}}>
     {t("responsibleGambling.rayptoSmart.gamblingBlocks.disclaimer")}
    </div>
   </section>
  </div>
 );
};

export default RayptoSmart;
