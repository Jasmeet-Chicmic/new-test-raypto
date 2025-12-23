import React from "react";
import { Link } from "react-router-dom";
import "./FAQ.css";

const FAQ = () => {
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
                <h1 className="page-main-title">Responsible Gambling FAQ's</h1>
            </section>

            {/* FAQ 1 */}
            <section className="faq-section">
                <h2 className="faq-question">1. Isn't problem gambling just a financial problem?</h2>
                <p className="faq-answer">
                    No. Problem gambling is a behavioural addiction that has financial and other consequences. Even if the person pays off their gambling debts, they can still have other problems caused by gambling.
                </p>
            </section>

            {/* FAQ 2 */}
            <section className="faq-section">
                <h2 className="faq-question">2. Do you have to wager often to be considered as someone being affected by problem gambling?</h2>
                <p className="faq-answer">
                    It really doesn't matter how often a person wagers. If a person's gambling is causing emotional, physical, financial, relationship or other challenges for themselves and the people around them, then they are affected as a result of problem gambling.
                </p>
            </section>

            {/* FAQ 3 */}
            <section className="faq-section">
                <h2 className="faq-question">3. How much money do you have to lose before gambling is a problem?</h2>
                <p className="faq-answer">
                    The amount of money lost or won does not determine when gambling becomes problematic. Problem gambling is a behavioural addiction, of which negatively affects ones finances simply as a direct result of the behavioural addiction. While gambling can cause financial problems, it is not the only warning sign of a gambling problem. When gambling affects an individual's relationships, job, mental, physical or financial well-being, it is problematic.
                </p>
            </section>

            {/* FAQ 4 */}
            <section className="faq-section">
                <h2 className="faq-question">4. Who is at risk for problem gambling?</h2>
                <p className="faq-answer">
                    Problem gambling does not discriminate and can impact anyone who gambles regardless of economic, social, cultural or levels of education. Anyone who gambles can develop a gambling problem. Certain factors can increase your risk of developing a gambling addiction, genetics, environment, medical history and age may all play a role.
                </p>
            </section>

            {/* FAQ 5 */}
            <section className="faq-section">
                <h2 className="faq-question">5. How can I protect myself from problem gambling?</h2>
                <ul className="faq-list">
                    <li>Educate yourself on the risks associated to gambling</li>
                    <li>Understand that gambling is entertainment, not a source of income</li>
                    <li>Use of Responsible Gambling tools plays a critical role in managing your gambling activities</li>
                    <li><Link to="/responsible-gambling/budget-calculator" className="text-link">Budget</Link> for your gambling activities</li>
                    <li>Avoid chasing losses or wins, no bet outcome is guaranteed</li>
                    <li>When the fun stops, it is a clear indication that you need to stop</li>
                </ul>
            </section>

            {/* FAQ 6 */}
            <section className="faq-section">
                <h2 className="faq-question">6. What are responsible gambling interactions?</h2>
                <p className="faq-answer">
                    Responsible gambling interactions are communicated in the form of an email or software messaging. These interactions are aimed at promoting healthy gambling activity, assisting you in understanding the tools and resources available in order to manage your gambling activities. They typically include information about setting limits, <Link to="/responsible-gambling/recognise-signs" className="text-link">recognising signs</Link> of problem gambling, and accessing <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="text-link">support</a> resources.
                </p>
            </section>

            {/* Help Organizations */}
            <section className="faq-section help-section">
                <h2 className="section-title">Help Organizations</h2>
                <p className="section-content">
                    If you are worried about yourself, or if someone you know is having problems managing their gambling, there are several external support agencies that can assist with providing advice.
                </p>

                <div className="help-org">
                    <h3 className="org-title">Gamblers Anonymous</h3>
                    <p className="org-info">
                        Website: <a href="https://gamblersanonymous.org/ga/" target="_blank" rel="noopener noreferrer" className="text-link">https://gamblersanonymous.org/ga/ ↗</a>
                    </p>
                </div>

                <div className="help-org">
                    <h3 className="org-title">Gambling Therapy</h3>
                    <p className="org-info">
                        Website: <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.gamblingtherapy.org/ ↗</a>
                    </p>
                    <p className="org-info">
                        Contact: <a href="mailto:support@gamblingtherapy.org" className="text-link">support@gamblingtherapy.org ↗</a>
                    </p>
                </div>

                <div className="help-org">
                    <h3 className="org-title">The National Council on Problem Gambling</h3>
                    <p className="org-info">
                        The National Council on Problem Gambling provides a range of resources, including answers to commonly asked questions, a gambling behavior self-assessment, information about treatment and the National Problem Gambling Helpline (1-800-GAMBLER) to connect you with help in your state (Canada).
                    </p>
                    <p className="org-info" style={{ marginTop: "8px" }}>
                        Tel: <a href="tel:+18004262537" className="text-link">+1 800 426 2537</a> | Chat: <a href="https://www.ncpgambling.org/help-treatment/chat/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.ncpgambling.org/help-treatment/chat/ ↗</a>
                    </p>
                </div>
            </section>
        </div>
    );
};

export default FAQ;
