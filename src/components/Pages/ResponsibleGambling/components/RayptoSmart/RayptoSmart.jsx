import React from "react";
import { Link } from "react-router-dom";
import IMAGES from "../../../../../assets/images";
import { ContentSection } from "../index";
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

// Tips data
const RAYPTO_SMART_TIPS = [
    {
        id: 1,
        icon: <TipIcon1 />,
        title: "Prioritize Activities",
        description: "Effective management of your gambling activities can be done by prioritizing other recreational activities too",
        color: "#2196F3"
    },
    {
        id: 2,
        icon: <TipIcon2 />,
        title: "Plan Your Session",
        description: "Before a gambling session, have a plan in mind of how much you want to spend gambling, and how long you will be gambling for",
        color: "#4CAF50"
    },
    {
        id: 3,
        icon: <TipIcon3 />,
        title: "Spend Wisely",
        description: "Do not spend more than what you can afford to lose",
        color: "#FF9800"
    },
    {
        id: 4,
        icon: <TipIcon4 />,
        title: "Know the Risks",
        description: "Understanding the odds and knowing the risks associated with gambling",
        color: "#03A9F4"
    },
    {
        id: 5,
        icon: <TipIcon5 />,
        title: "Know When to Stop",
        description: "Identify when you are no longer having fun or where gambling has become a problem for you, and stop",
        color: "#607D8B"
    },
    {
        id: 6,
        icon: <TipIcon6 />,
        title: "Set Limits",
        description: "Set loss limits, wager limits to assist with managing your gambling activities",
        color: "#00BCD4"
    }
];

const TipCard = ({ tip }) => (
    <div className="raypto-smart-tip-card">
        <div className="tip-icon"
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
    return (
        <div className="raypto-smart-page">
            {/* Logo */}
            <div className="responsible-gambling-logo">
                <img src={IMAGES.fullLogo} alt="Raypto Logo" />
            </div>

            {/* Mission Statement */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Mission Statement</h2>
                <p className="section-content">
                    Raypto is dedicated to fostering responsible gambling practices to all customers on our platform and within our community.
                    We are committed to ensuring that our customers are educated on our various responsible gambling tools available for use,
                    promote gambling as a form of entertainment and empowering individuals to make informed decisions about their gambling activities.
                </p>
            </section>

            {/* 6 Tips Section */}
            <section className="raypto-smart-section">
                <h2 className="section-title">6 Tips For Effective Management Of Your Gambling Activities</h2>
                <div className="tips-grid">
                    {RAYPTO_SMART_TIPS.map((tip) => (
                        <TipCard key={tip.id} tip={tip} />
                    ))}
                </div>
            </section>

            {/* Information Sections */}
            <section className="raypto-smart-section">
                <h3 className="info-title">House Advantage/House Edge</h3>
                <p className="info-content">
                    Games have a house edge to ensure a percentage of the total amount wagered is returned to the House, which in this case is Raypto.
                </p>
            </section>

            <section className="raypto-smart-section">
                <h3 className="info-title">Randomness</h3>
                <p className="info-content">
                    All gambling has an element of randomness - there is no way to control the outcome of any casino game or sporting event.
                </p>
            </section>

            <section className="raypto-smart-section">
                <h3 className="info-title">Independent Outcomes</h3>
                <p className="info-content">
                    Games/Spins are not related. Their outcomes are not dependent on how much, or how long, you've previously played the game for.
                </p>
            </section>

            <section className="raypto-smart-section">
                <h3 className="info-title">Odds and Probability</h3>
                <p className="info-content">
                    Odds and probability are ways to describe your chances of winning. Whilst the odds can appear to be low, there are no certainties in betting.
                </p>
            </section>

            {/* Introducing Our Responsible Gambling Tools */}
            <section className="raypto-smart-section tools-intro">
                <h2 className="section-title">Introducing Our Responsible Gambling Tools</h2>
                <p className="section-content">
                    Gambling should always be a form of entertainment. In order to assist you in keeping your gambling activities fun, Raypto has
                    a range of responsible gambling tools which you are able to make use of at any point in time.
                </p>
                <p className="tagline">Play for fun, not for funds.</p>
            </section>

            {/* Gambling Limits */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Gambling Limits</h2>

                <div className="limit-subsection">
                    <h3 className="subsection-title">Loss Limits</h3>
                    <p className="info-content">
                        A loss limit allows you to set a limit on how much you can afford to lose over your set period of time. The limit can be set
                        over a period of one day, one week or one month. It is a net loss limit. Profits made during your set period will not count
                        towards your limit amount. If you are profitable during the set period, you are able to use your profits to continue to wager
                        and bet until you reach your loss limit. Unsettled bets count towards the limit. Please check your unsettled bets if you are
                        unable to place bets, as these unsettled bets may be causing you to reach your limit.
                    </p>
                </div>

                <div className="limit-subsection">
                    <h3 className="subsection-title">Wager Limits</h3>
                    <p className="info-content">
                        A wager limit (or betting limit) allows you to set a limit on how much you can wager over your set period of time. The
                        maximum bet limit can be set over a period of one day, one week or one month. The limit <em>is not a net limit</em> so profits are
                        excluded. This means, if you are profitable during the period these profits are not offset against your maximum bet limit.
                    </p>
                    <p className="info-content">
                        Decreasing an existing limit(s) is effective immediately. When increasing your limit(s), your new limit(s) will be subject to a <strong>24-hour cool off period</strong> before your new limit takes effect.
                    </p>
                </div>
            </section>

            {/* Deposit Limits */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Deposit Limits</h2>
                <p className="info-content">
                    At Raypto, we are committed to promoting responsible gambling and giving you greater control over your gambling activities.
                    That's why we offer deposit limits, a tool designed to help you manage how much money you can deposit and play with over a set period.
                </p>

                <div className="limit-subsection">
                    <h3 className="subsection-title">Deposit Limits - Fiat Currency</h3>
                    <p className="info-content">
                        Deposit limits allow you to cap the amount of money you can deposit daily. Once you reach your set deposit limit, you won't
                        be able to deposit more funds until the daily limit has reset.
                    </p>
                    <p className="info-note">
                        Note: When setting your deposit limit, the limit is configured in USD (United States Dollar).
                    </p>
                </div>

                <div className="limit-subsection">
                    <h3 className="subsection-title">Deposit Limits - Cryptocurrency</h3>
                    <p className="info-content">
                        <strong>Withholding Crypto Balance:</strong> Your withholding balance refers to crypto deposits only, and are funds you have deposited in
                        excess of your set deposit limit, which is temporarily held and unavailable for use. Once your daily deposit limit resets, an
                        amount equal to your limit will be released from your withholding balance and made available in your account. Currently, it
                        is important to note that Raypto supports daily deposit limits only.
                    </p>
                </div>
            </section>

            {/* How to Set a Deposit Limit */}
            <section className="raypto-smart-section">
                <h2 className="section-title">How to Set a Deposit Limit:</h2>
                <div className="steps-list">
                    <p className="step-item">
                        <strong>Step 1:</strong> Go to <Link to="/responsible-gambling/deposit-limits" className="text-link">Responsible Gambling Page</Link> &gt; Select the <Link to="/responsible-gambling/deposit-limits" className="text-link">Deposit Limits</Link> option
                    </p>
                    <p className="step-item">
                        <strong>Step 2:</strong> Select the option <strong>'Add Limit'</strong>
                    </p>
                    <p className="step-item">
                        <strong>Step 3:</strong> Enter your desired amount you wish to set
                    </p>
                    <p className="step-item">
                        <strong>Step 4:</strong> Proceed by clicking on <strong>'Add Limit'</strong> to process limit request
                    </p>
                </div>

                <div className="abilities-section">
                    <p>You have the ability to:</p>
                    <ul className="abilities-list">
                        <li>Set a deposit limit</li>
                        <li>Increase a deposit limit</li>
                        <li>Decrease a deposit limit</li>
                        <li>Remove a deposit limit</li>
                    </ul>
                </div>

                <div className="note-section">
                    <h4 className="note-title">Note: Cooling-Off Periods</h4>
                    <p className="info-content">
                        Setting or decreasing your deposit limit is effective immediately. Increasing or removing your existing deposit limit is subject
                        to a 24-hour cooling off period.
                    </p>
                </div>

                <div className="important-note">
                    <p>
                        <strong>Important Notes:</strong> Deposit limits apply only to deposits, not to wagers or losses. To set a wager or loss limit, see <Link to="/responsible-gambling/gambling-limits" className="text-link">here</Link>.
                    </p>
                </div>
            </section>

            {/* Self-Exclusion */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Self-Exclusion</h2>
                <p className="info-content">
                    A <Link to="/responsible-gambling/self-exclusion" className="text-link">self-exclusion</Link> tool offers the ability to suspend all access to your account should you feel that you are at risk of developing a <Link to="/responsible-gambling/recognise-signs" className="text-link">gambling problem</Link>, or in some cases, believe you currently have one.
                </p>

                <p className="info-content" style={{ marginTop: "16px" }}>The available periods are as follows:</p>
                <ul className="abilities-list">
                    <li>6 Months</li>
                    <li>1 Year</li>
                    <li>2 Years</li>
                    <li>3 Years</li>
                    <li>4 Years</li>
                    <li>5 Years</li>
                    <li>10 years</li>
                    <li>Indefinite</li>
                </ul>

                <p className="info-content" style={{ marginTop: "16px" }}>
                    In the event an <Link to="/responsible-gambling/self-exclusion" className="text-link">indefinite exclusion</Link> is set, access to your account(s) will remain blocked until such time should you actively request to revoke the indefinite exclusion. The indefinite exclusion imposes a <strong>minimum exclusion period of at least 6 months</strong>, from the date of application. Once the 6 month period has lapsed, your account can be considered for reactivation subject to a formal return to play review.
                </p>

                <p className="info-content" style={{ marginTop: "12px" }}>
                    In order to initiate the review process, please contact our support team via email <a href="mailto:support@raypto.com" className="text-link">support@raypto.com</a>
                </p>
            </section>

            {/* Break in Play */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Break in Play</h2>
                <p className="info-content">
                    Raypto also provides alternative options to suspend your account temporarily, known as <Link to="/responsible-gambling/self-exclusion" className="text-link">Break in Play</Link>. Whether you would like to take a break from gambling to re-evaluate your personal goals, save some money or simply spend time on other activities, the option is made available to you.
                </p>

                <p className="info-content" style={{ marginTop: "16px" }}>The available periods are as follows:</p>
                <ul className="abilities-list">
                    <li>1 Day</li>
                    <li>1 Week</li>
                    <li>1 Month</li>
                    <li>2 Months</li>
                    <li>3 Months</li>
                </ul>

                <div className="note-section">
                    <p className="info-content">
                        <strong>Note:</strong> Raypto reserves the right to self-exclude a customers account should we determine that gambling may not be safe for you to continue.
                    </p>
                </div>
            </section>

            {/* Applying a Self-Exclusion on your Account */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Applying a Self-Exclusion on your Account</h2>
                <div className="steps-list">
                    <p className="step-item">
                        <strong>1.</strong> Navigate to our Raypto Smart Self-Exclusion <Link to="/responsible-gambling/self-exclusion" className="text-link">page</Link>
                    </p>
                    <p className="step-item">
                        <strong>2.</strong> Select the <strong>'Request Self-Exclusion'</strong> option in the bottom right hand corner
                    </p>
                    <p className="step-item">
                        <strong>3.</strong> Using the drop down options, select the applicable timeframe
                    </p>
                    <p className="step-item">
                        <strong>4.</strong> Once you have selected the timeframe, proceed by clicking <strong>'Next'</strong>
                    </p>
                    <p className="step-item">
                        <strong>5.</strong> Confirm your self-exclusion by proceeding with clicking on the <strong>'Confirm'</strong> option
                    </p>
                </div>

                <div className="note-section" style={{ marginTop: "24px" }}>
                    <p className="info-content"><strong>Note:</strong></p>
                    <ul className="abilities-list">
                        <li>It will not be possible to reactivate your account until the chosen time period has lapsed</li>
                        <li>Where a defined self-exclusion is in effect, your account will automatically reactivate once the chosen time period has lapsed</li>
                        <li>Where an indefinite self-exclusion is in effect, whether applied by the client or operator, a minimum of 6 months must pass before the account can be considered for review</li>
                    </ul>
                </div>
            </section>

            {/* Closing My Raypto Account */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Closing My Raypto Account</h2>
                <p className="info-content">
                    Raypto provides the option to close your account should you wish. An individual may opt to close their account for different reasons, perhaps does not find gambling entertaining anymore, or for any other personal reasons unrelated to problem gambling.
                </p>

                <p className="info-content" style={{ marginTop: "12px" }}>
                    To close your account, a request must be made to our Customer Support Team via chat or email which is <a href="mailto:support@raypto.com" className="text-link">support@raypto.com</a>
                </p>

                <p className="info-content" style={{ marginTop: "16px" }}>
                    It is important to note that once your account has been closed, Raypto will prohibit you from:
                </p>
                <ul className="abilities-list">
                    <li>Accessing your account</li>
                    <li>Receiving any further bonuses or promotional material</li>
                </ul>
            </section>

            {/* Reactivating Your Closed Account */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Reactivating Your Closed Account</h2>
                <p className="info-content">
                    In the event you wish to reactivate your account, a formal written request needs to be made via chat or email service (<a href="mailto:support@raypto.com" className="text-link">support@raypto.com</a>) for the account to be reactivated. A minimum cool off period of 24 hours must lapse from the time the account was closed, before your account may be considered for reopening. In some instances, Raypto may, at our discretion, conduct internal checks prior to making a decision to reopen an account.
                </p>

                <p className="info-content" style={{ marginTop: "12px" }}>
                    <strong>Note:</strong> Raypto reserves the right to close a customers account at any point in time, at our sole discretion.
                </p>
            </section>

            {/* Help Organizations */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Help Organizations</h2>
                <p className="info-content">
                    If you are worried about yourself, or if someone you know is having problems managing their gambling, there are several external support agencies that can assist with providing advice.
                </p>

                <div className="help-org">
                    <h3 className="subsection-title">Gamblers Anonymous</h3>
                    <p className="info-content">
                        Website: <a href="https://gamblersanonymous.org/ga/" target="_blank" rel="noopener noreferrer" className="text-link">https://gamblersanonymous.org/ga/ </a>
                    </p>
                </div>

                <div className="help-org">
                    <h3 className="subsection-title">Gambling Therapy</h3>
                    <p className="info-content">
                        Website: <a href="https://www.gamblingtherapy.org/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.gamblingtherapy.org/ </a>
                    </p>
                    <p className="info-content">
                        Contact: <a href="mailto:support@gamblingtherapy.org" className="text-link">support@gamblingtherapy.org </a>
                    </p>
                </div>

                <div className="help-org">
                    <h3 className="subsection-title">The National Council on Problem Gambling</h3>
                    <p className="info-content">
                        The National Council on Problem Gambling provides a range of resources, including answers to commonly asked questions, a gambling behavior self-assessment, information about treatment and the National Problem Gambling Helpline (1-800-GAMBLER) to connect you with help in your state (Canada).
                    </p>
                    <p className="info-content" style={{ marginTop: "8px" }}>
                        Tel: <a href="tel:+18004262537" className="text-link">+1 800 426 2537</a> | Chat: <a href="https://www.ncpgambling.org/help-treatment/chat/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.ncpgambling.org/help-treatment/chat/ </a>
                    </p>
                </div>

                <div className="help-org">
                    <h3 className="subsection-title">Gamtalk</h3>
                    <p className="info-content">
                        Gamtalk provides information on helplines, treatment and online resources from organizations around the world dedicated to helping those struggling with problem gambling.
                    </p>
                    <p className="info-content" style={{ marginTop: "8px" }}>
                        Website: <a href="https://www.gamtalk.org/treatment-support/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.gamtalk.org/treatment-support/ </a>
                    </p>
                </div>
            </section>

            {/* Minors */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Minors</h2>
                <p className="info-content">
                    Raypto.com does not support underage gambling.
                </p>
                <p className="info-content" style={{ marginTop: "12px" }}>
                    Underage gambling is illegal, and is defined as anyone who is under the age of 18 years old at the time of account registration.
                </p>
                <p className="info-content" style={{ marginTop: "12px" }}>
                    No winnings should be paid to such players if identified as someone who is underage.
                </p>
            </section>

            {/* Tips for Parents */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Tips for Parents</h2>
                <ul className="abilities-list">
                    <li>Do not leave your computer unattended when your casino software is running.</li>
                    <li>Password-protect your casino program.</li>
                    <li>Do not allow minors to participate in any gambling activity.</li>
                    <li>Keep your casino account number and payment card(s) out of reach of minors.</li>
                    <li>Do not save passwords onto your computer.</li>
                    <li>Limit the amount of time your children spend online and make use of software to prevent your children from accessing inappropriate material.</li>
                </ul>
            </section>

            {/* Gambling Blocks */}
            <section className="raypto-smart-section">
                <h2 className="section-title">Gambling Blocks</h2>
                <p className="info-content">
                    There are gambling site blocker apps available to help restrict access to gambling websites as a protective measure in safeguarding yourself, or in some instances, safeguarding the risk of gambling exposure to a minor. Betblocker
                </p>
                <p className="info-content" style={{ marginTop: "8px" }}>
                    <a href="https://www.betblocker.org/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.betblocker.org/ </a>
                </p>

                <div className="help-org" style={{ marginTop: "24px" }}>
                    <h3 className="subsection-title">Netnanny:</h3>
                    <p className="info-content">
                        Netnanny offers protective measures which varies from website and app blocks to parental controls.
                    </p>
                    <p className="info-content" style={{ marginTop: "8px" }}>
                        Website: <a href="https://www.netnanny.com/" target="_blank" rel="noopener noreferrer" className="text-link">https://www.netnanny.com </a>
                    </p>
                </div>
                <div className="help-org" style={{ marginTop: "24px" }}>
                    <h3 className="subsection-title">Gamblock:</h3>
                    <p className="info-content">
                        Gamblock is a mobile app that blocks access to thousands of gambling websites and provides access to useful resources.
                    </p>
                    <p className="info-content" style={{ marginTop: "8px" }}>
                        Website: <a href="http://www.gamblock.com/" target="_blank" rel="noopener noreferrer" className="text-link">http://www.gamblock.com </a>
                    </p>
                </div>
                <div style={{ marginTop: "24px" }}>*RAYPTO does not accept any liability in respect of any third-party software.</div>
            </section>
        </div>
    );
};

export default RayptoSmart;
