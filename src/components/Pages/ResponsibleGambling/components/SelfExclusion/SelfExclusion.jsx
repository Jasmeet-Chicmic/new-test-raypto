import React from "react";
import { Link } from "react-router-dom";
import "./SelfExclusion.css";

const SelfExclusion = () => {
    return (
        <div className="self-exclusion-page">
            {/* Hero Banner */}
            <div className="self-exclusion-hero">
                <div className="hero-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
                        <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                </div>
            </div>

            {/* Break In Play Card */}
            <div className="exclusion-card">
                <div className="card-content">
                    <h2 className="card-title">Break In Play</h2>
                    <p className="card-description">
                        If you want to take a short break from betting and gaming with us, you can do so by taking a Time-Out for a period of 24 hours, 48 hours, 7 days, 30 days, 2 months, 3 months. Once you begin your Time-Out, you will not be able to use your account for betting and gaming, although you will still be able to log in to withdraw any remaining balance. It will not be possible to reactivate your account until your chosen period has ended.
                    </p>
                </div>
                <div className="card-footer">
                    <span className="learn-more">
                        Learn more about <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">Break In Play</Link>
                    </span>
                    <button className="btn-request">Request Break In Play</button>
                </div>
            </div>

            {/* Self Exclusion Card */}
            <div className="exclusion-card">
                <div className="card-content">
                    <h2 className="card-title">Self Exclusion</h2>
                    <p className="card-description">
                        If you feel you are at risk of developing a gambling problem or believe you currently have a gambling problem, please consider using Self-Exclusion which prevents you gambling with Raypto for a specified period of 6 months, 1 year, 2 years, 3 years, 4 years, 5 years, 10 years or indefinitely. If you want to stop playing for other reasons, please consider a Time-Out or using Account Closure.
                    </p>
                </div>
                <div className="card-footer">
                    <span className="learn-more">
                        Learn more about <Link to="/responsible-gambling/raypto-smart" className="text-link-bold">Self Exclusion</Link>
                    </span>
                    <button className="btn-request btn-self-exclusion">Request Self Exclusion</button>
                </div>
            </div>
        </div>
    );
};

export default SelfExclusion;
