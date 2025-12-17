import React from "react";
import "./ContentSection.css";

const ContentSection = ({ title, children, className = "" }) => {
    return (
        <div className={`responsible-gambling-section ${className}`}>
            {title && <h3 className="responsible-gambling-section-title">{title}</h3>}
            {children}
        </div>
    );
};

export default ContentSection;
