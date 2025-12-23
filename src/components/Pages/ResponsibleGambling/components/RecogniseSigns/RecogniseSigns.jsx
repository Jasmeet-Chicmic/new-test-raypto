import React from "react";
import { Link } from "react-router-dom";
import IMAGES from "../../../../../assets/images";
import "./RecogniseSigns.css";

const RecogniseSigns = () => {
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
                <h2 className="section-title">Recognise The Signs of Gambling Dependency?</h2>
                <p className="section-content">
                    Often we find it is easier identifying problem gambling in others, but harder to recognise when this affects us as individuals.
                    Although problem gambling often results in financial problems – the impact of problem gambling usually stretches much further than this.
                    Recognizing the effects of gambling dependency is crucial in identifying and addressing the problem before it escalates further.
                    Gambling dependency, also known as gambling addiction or gambling disorder, can have profound consequences on various aspects of an individual's life.
                </p>
            </section>

            {/* Is Gambling Affecting My Mental Health? */}
            <section className="recognise-signs-section">
                <h2 className="section-title">Is Gambling Affecting My Mental Health?</h2>
                <p className="section-content">
                    Problem gambling can have a serious impact on your mental health. Do any of these statements sound familiar to you?
                </p>
                <ul className="signs-list">
                    <li>I have extreme emotions or mood swings</li>
                    <li>I feel that gambling is the only thing I really enjoy</li>
                    <li>I have difficulty sleeping</li>
                    <li>I often feel depressed or anxious</li>
                    <li>I have suicidal thoughts</li>
                    <li>I use gambling to avoid difficulties</li>
                </ul>
            </section>

            {/* Is Gambling Affecting My Relationships? */}
            <section className="recognise-signs-section">
                <h2 className="section-title">Is Gambling Affecting My Relationships?</h2>
                <p className="section-content">
                    Gambling addiction can have a serious impact on relationships which can make it even harder on the gambler. Consider the following:
                </p>
                <ul className="signs-list">
                    <li>I'm arguing more with my partner or family – especially about money, budgeting and debt.</li>
                    <li>I'm preoccupied with gambling and finding it difficult to focus on other things.</li>
                    <li>I'm spending less time with my friends and more time gambling.</li>
                    <li>I'm not able to tell people the truth about how much I have lost.</li>
                    <li>I'm stealing money from friends and family to gamble with.</li>
                </ul>

                <p className="section-content" style={{ marginTop: "20px" }}>
                    The impact of gambling on relationships is profound and multifaceted, affecting not only the individuals directly involved but also their loved ones, including children.
                    Recognizing the signs of gambling addiction and seeking <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="text-link">help ↗</a> early is crucial in mitigating its destructive effects on relationships.
                    Counseling, therapy, support groups, and financial guidance can provide individuals and families with the tools they need to navigate the challenges posed by gambling addiction and rebuild their relationships on a foundation of trust, communication, and mutual support.
                </p>
            </section>

            {/* Is Gambling Affecting My Finances? */}
            <section className="recognise-signs-section">
                <h2 className="section-title">Is Gambling Affecting My Finances?</h2>
                <p className="section-content">
                    One of the most obvious ways in which gambling can become problematic is when debt begins to mount or when savings or money meant for other things is being spent on gambling.
                </p>

                <p className="section-content" style={{ marginTop: "16px" }}>
                    Do any of these statements describe your situation?
                </p>
                <ul className="signs-list">
                    <li>I am struggling to pay my bills on time.</li>
                    <li>I am juggling my credit card debt.</li>
                    <li>I have taken out a payday loan.</li>
                    <li>I am using business money to gamble with.</li>
                    <li>I have gambled with my savings.</li>
                    <li>I am hiding my financial situation from those close to me.</li>
                </ul>

                <p className="section-content" style={{ marginTop: "20px" }}>
                    Recognizing the signs of gambling addiction and seeking professional <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="text-link">help ↗</a> is paramount in mitigating the financial fallout and reclaiming control over one's financial future.
                    Through counseling, support groups, and financial planning, individuals can break free from the grip of gambling addiction and embark on a path towards financial stability and recovery.
                </p>
            </section>

            {/* Contact Section */}
            <section className="recognise-signs-section contact-section">
                <p className="section-content">
                    Raypto is committed to responsible gambling, for more information visit <a href="https://www.gamblingtherapy.org" target="_blank" rel="noopener noreferrer" className="text-link">https://www.gamblingtherapy.org ↗</a>
                </p>
                <p className="section-content">
                    Contact: <a href="mailto:support@gamblingtherapy.org" className="text-link">support@gamblingtherapy.org ↗</a>
                </p>
            </section>
        </div>
    );
};

export default RecogniseSigns;
