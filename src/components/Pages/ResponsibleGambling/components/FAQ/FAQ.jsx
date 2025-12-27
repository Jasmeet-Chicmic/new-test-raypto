import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import "./FAQ.css";

const FAQ = () => {
 const {t} = useTranslation();
 return (
  <div className="faq-page">
   {/* Hero Banner */}
   <div className="faq-hero">
    <div className="hero-icon">
     <span className="question-mark">?</span>
    </div>
   </div>

   {/* Main Title */}
   <section className="faq-section">
    <h1 className="page-main-title">{t("responsibleGambling.tabs.faq")}</h1>
   </section>

   {/* FAQ 1 */}
   <section className="faq-section">
    <h2 className="faq-question">1. {t("responsibleGambling.faq.q1")}</h2>
    <p className="faq-answer">{t("responsibleGambling.faq.a1")}</p>
   </section>

   {/* FAQ 2 */}
   <section className="faq-section">
    <h2 className="faq-question">2. {t("responsibleGambling.faq.q2")}</h2>
    <p className="faq-answer">{t("responsibleGambling.faq.a2")}</p>
   </section>

   {/* FAQ 3 */}
   <section className="faq-section">
    <h2 className="faq-question">3. {t("responsibleGambling.faq.q3")}</h2>
    <p className="faq-answer">{t("responsibleGambling.faq.a3")}</p>
   </section>

   {/* FAQ 4 */}
   <section className="faq-section">
    <h2 className="faq-question">4. {t("responsibleGambling.faq.q4")}</h2>
    <p className="faq-answer">{t("responsibleGambling.faq.a4")}</p>
   </section>

   {/* FAQ 5 */}
   <section className="faq-section">
    <h2 className="faq-question">5. {t("responsibleGambling.faq.q5")}</h2>
    <ul className="faq-list">
     {t("responsibleGambling.faq.a5", {returnObjects: true}).map(
      (item, index) => (
       <li key={index}>{item}</li>
      )
     )}
    </ul>
   </section>

   {/* FAQ 6 */}
   <section className="faq-section">
    <h2 className="faq-question">6. {t("responsibleGambling.faq.q6")}</h2>
    <p className="faq-answer">{t("responsibleGambling.faq.a6")}</p>
   </section>

   {/* Help Organizations */}
   <section className="faq-section help-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.helpOrganizations")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.rayptoSmart.helpOrgs.intro")}
    </p>

    {t("responsibleGambling.rayptoSmart.helpOrgs.orgs", {
     returnObjects: true,
    }).map((org, index) => (
     <div className="help-org" key={index}>
      <h3 className="org-title">{org.name}</h3>
      {org.content && <p className="org-info">{org.content}</p>}
      {org.website && (
       <p className="org-info" style={{marginTop: org.content ? "8px" : "0"}}>
        {t("common.website")}:{" "}
        <a
         href={org.website}
         target="_blank"
         rel="noopener noreferrer"
         className="text-link"
        >
         {org.website} ↗
        </a>
       </p>
      )}
      {org.email && (
       <p className="org-info">
        {t("common.contact")}:{" "}
        <a href={`mailto:${org.email}`} className="text-link">
         {org.email} ↗
        </a>
       </p>
      )}
      {org.tel && (
       <p className="org-info" style={{marginTop: "8px"}}>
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
           {org.chat} ↗
          </a>
         </>
        )}
       </p>
      )}
     </div>
    ))}
   </section>
  </div>
 );
};

export default FAQ;
