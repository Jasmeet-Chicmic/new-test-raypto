import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { LANGUAGES, changeLanguage } from "../../../i18n";
import IMAGES from "../../../assets/images";
import "./LanguageSwitcher.css";
import PropTypes from "prop-types";
/**
 * LanguageSwitcher component with two variants:
 * - 'dropdown': Full dropdown with label (for open sidebar)
 * - 'popover': Icon-only button with popover (for closed sidebar)
 */
const LanguageSwitcher = ({ variant = "dropdown" }) => {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    const currentLanguage = LANGUAGES.find((lang) => lang.code === i18n.language) || LANGUAGES[0];

    const handleLanguageChange = (languageCode) => {
        changeLanguage(languageCode);
        setIsOpen(false);
    };

    // Close popover when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        }

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [isOpen]);

    // Popover variant for closed sidebar
    if (variant === "popover") {
        return (
            <div className="language-switcher-popover" ref={containerRef}>
                <button
                    className="language-switcher-icon-btn"
                    onClick={() => setIsOpen(!isOpen)}
                    title={currentLanguage.nativeLabel}
                >
                    <img src={IMAGES.Language} alt="Language" width={22} height={22} />
                </button>

                {isOpen && (
                    <div className="language-popover">
                        <div className="language-popover-header">
                            <span>Select Language</span>
                        </div>
                        {LANGUAGES.map((language) => (
                            <button
                                key={language.code}
                                className={`language-option ${i18n.language === language.code ? "active" : ""}`}
                                onClick={() => handleLanguageChange(language.code)}
                            >
                                <span className="language-native">{language.nativeLabel}</span>
                                <span className="language-english">({language.label})</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        );
    }

    // Default dropdown variant for open sidebar
    return (
        <div className="language-switcher" ref={containerRef}>
            <button
                className="language-switcher-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span className="language-icon">
                    <img src={IMAGES.Language} alt="Language" width={22} height={22} />
                </span>
                <span className="language-label">{currentLanguage.nativeLabel}</span>
                <span className={`language-arrow ${isOpen ? "open" : ""}`}>
                    <img src={IMAGES.DownArrow} alt="Arrow" width={12} height={12} />
                </span>
            </button>

            {isOpen && (
                <div className="language-dropdown">
                    {LANGUAGES.map((language) => (
                        <button
                            key={language.code}
                            className={`language-option ${i18n.language === language.code ? "active" : ""}`}
                            onClick={() => handleLanguageChange(language.code)}
                        >
                            <span className="language-native">{language.nativeLabel}</span>
                            <span className="language-english">({language.label})</span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

LanguageSwitcher.propTypes = {
 variant: PropTypes.string,
};

export default LanguageSwitcher;

