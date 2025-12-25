import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import IMAGES from "../../../../../assets/images";
import "./RecogniseSigns.css";

const RecogniseSigns = () => {
 const {t} = useTranslation();
 return (
  <div className="recognise-signs-page">
   {/* Hero Banner */}
   <div className="recognise-signs-hero">
    <div className="hero-icon">
     <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
      <path d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z" />
     </svg>
    </div>
   </div>

   {/* Main Intro Section */}
   <section className="recognise-signs-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.recogniseSigns")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.recogniseSigns.intro.content")}
    </p>
   </section>

   {/* Is Gambling Affecting My Mental Health? */}
   <section className="recognise-signs-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.mentalHealth")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.recogniseSigns.mentalHealth.content")}
    </p>
    <ul className="signs-list">
     {t("responsibleGambling.recogniseSigns.mentalHealth.signs", {
      returnObjects: true,
     }).map((sign, index) => (
      <li key={index}>{sign}</li>
     ))}
    </ul>
   </section>

   {/* Is Gambling Affecting My Relationships? */}
   <section className="recognise-signs-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.relationships")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.recogniseSigns.relationships.content1")}
    </p>
    <ul className="signs-list">
     {t("responsibleGambling.recogniseSigns.relationships.signs", {
      returnObjects: true,
     }).map((sign, index) => (
      <li key={index}>{sign}</li>
     ))}
    </ul>

    <p className="section-content" style={{marginTop: "20px"}}>
     {t("responsibleGambling.recogniseSigns.relationships.content2")}
    </p>
   </section>

   {/* Is Gambling Affecting My Finances? */}
   <section className="recognise-signs-section">
    <h2 className="section-title">
     {t("responsibleGambling.sections.finances")}
    </h2>
    <p className="section-content">
     {t("responsibleGambling.recogniseSigns.finances.content1")}
    </p>

    <p className="section-content" style={{marginTop: "16px"}}>
     {t("responsibleGambling.recogniseSigns.finances.content2")}
    </p>
    <ul className="signs-list">
     {t("responsibleGambling.recogniseSigns.finances.signs", {
      returnObjects: true,
     }).map((sign, index) => (
      <li key={index}>{sign}</li>
     ))}
    </ul>

    <p className="section-content" style={{marginTop: "20px"}}>
     {t("responsibleGambling.recogniseSigns.finances.content3")}
    </p>
   </section>

   {/* Contact Section */}
   <section className="recognise-signs-section contact-section">
    <p className="section-content">
     {t("responsibleGambling.recogniseSigns.contact.info")}
    </p>
    <p className="section-content">
     {t("responsibleGambling.recogniseSigns.contact.email")}
    </p>
   </section>
  </div>
 );
};

export default RecogniseSigns;
