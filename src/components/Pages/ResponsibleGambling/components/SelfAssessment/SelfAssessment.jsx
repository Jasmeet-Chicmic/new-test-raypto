import React, { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import Modal from "../../../../Modals/Modal";
import {
    useGetSelfAssessmentQuery,
    useSubmitSelfAssessmentMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import "./SelfAssessment.css";

// NODS Self-Assessment Questions
const ASSESSMENT_QUESTIONS = [
    {
        id: 1,
        question: "Have there ever been periods lasting 2 weeks or longer when you spent a lot of time thinking about your gambling experiences or planning future gambling ventures or bets?",
    },
    {
        id: 2,
        question: "Have there ever been periods lasting 2 weeks or longer when you spent a lot of time thinking about ways of getting money to gamble with?",
    },
    {
        id: 3,
        question: "Have there ever been periods when you needed to gamble with increasing amounts of money or with larger bets than before in order to get the same feeling of excitement?",
    },
    {
        id: 4,
        question: "Have you ever tried to stop, cut down, or control your gambling?",
    },
    {
        id: 5,
        question: "On one or more of the times when you tried to stop, cut down, or control your gambling, were you restless or irritable?",
    },
    {
        id: 6,
        question: "Have you ever tried but not succeeded in stopping, cutting down, or controlling your gambling?",
    },
    {
        id: 7,
        question: "Have you ever gambled as a way to escape from personal problems?",
    },
    {
        id: 8,
        question: "Have you ever gambled to relieve uncomfortable feelings such as guilt, anxiety, helplessness, or depression?",
    },
    {
        id: 9,
        question: "Has there ever been a period when, if you lost money gambling one day, you would often return another day to try to win back money you lost?",
    },
    {
        id: 10,
        question: "Have you ever lied to family members, friends, or others about how much you gamble or how much money you lost on gambling?",
    },
];

// ============================================
// MOCK DATA FOR TESTING - Set to false to use real API
// ============================================
const ENABLE_MOCK_DATA = false;

const MOCK_PREVIOUS_RESULT = {
    score: 3,
    completedAt: "2025-12-20T14:30:00.000Z",
    answers: { 1: "yes", 2: "no", 3: "yes", 4: "yes", 5: "no" }
};

/**
 * SelfAssessment Component
 * NODS Self-Assessment quiz for gambling habits.
 * Integrates with RTK Query API for data management.
 */
const SelfAssessment = () => {
    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);

    // RTK Query hooks
    const {
        data: assessmentResponse,
        isLoading: isLoadingAssessment,
    } = useGetSelfAssessmentQuery();

    const [submitSelfAssessment, { isLoading: isSubmitting }] = useSubmitSelfAssessmentMutation();

    // Extract previous assessment result from API or use mock data
    const apiResult = assessmentResponse?.data || null;
    const previousResult = ENABLE_MOCK_DATA ? MOCK_PREVIOUS_RESULT : apiResult;

    /**
     * Open modal and start assessment
     */
    const handleStartAssessment = useCallback(() => {
        setAnswers({});
        setCurrentQuestionIndex(0);
        setShowResults(false);
        setIsModalOpen(true);
    }, []);

    /**
     * Close modal
     */
    const handleCloseModal = useCallback(() => {
        setIsModalOpen(false);
    }, []);

    /**
     * Handle answer selection
     * @param {string} answer - "yes" or "no"
     */
    const handleAnswer = useCallback((answer) => {
        const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];

        setAnswers((prev) => ({
            ...prev,
            [currentQuestion.id]: answer,
        }));

        // Move to next question or show results
        if (currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
        } else {
            // All questions answered, show results
            setShowResults(true);
        }
    }, [currentQuestionIndex]);

    /**
     * Go to previous question
     */
    const handlePrevious = useCallback(() => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex((prev) => prev - 1);
        }
    }, [currentQuestionIndex]);

    /**
     * Calculate assessment score
     * @returns {number} - Number of "yes" answers
     */
    const calculateScore = useCallback(() => {
        return Object.values(answers).filter((answer) => answer === "yes").length;
    }, [answers]);

    /**
     * Get result message based on score
     * @param {number} score - Assessment score
     * @returns {Object} - Result object with title, message, and severity
     */
    const getResultMessage = (score) => {
        if (score === 0) {
            return {
                title: "No Problem Gambling Indicated",
                message: "Based on your answers, you don't appear to have any indicators of problem gambling. Continue to gamble responsibly!",
                severity: "low",
            };
        } else if (score <= 2) {
            return {
                title: "Low Risk",
                message: "You show some signs that could develop into problem gambling. Consider setting limits on your gambling activity.",
                severity: "low",
            };
        } else if (score <= 4) {
            return {
                title: "Moderate Risk",
                message: "Your answers indicate moderate risk for problem gambling. We recommend using our responsible gambling tools and considering professional support.",
                severity: "medium",
            };
        } else {
            return {
                title: "High Risk",
                message: "Your answers suggest you may be experiencing problem gambling. We strongly encourage you to seek professional help and consider using our self-exclusion tools.",
                severity: "high",
            };
        }
    };

    /**
     * Submit assessment results
     */
    const handleSubmitResults = useCallback(async () => {
        try {
            const score = calculateScore();
            await submitSelfAssessment({
                answers,
                score,
                completedAt: new Date().toISOString(),
            }).unwrap();

            console.log("Assessment submitted successfully");
            handleCloseModal();
        } catch (err) {
            console.error("Error submitting assessment:", err);
            // Still close modal even if API fails
            handleCloseModal();
        }
    }, [answers, calculateScore, submitSelfAssessment, handleCloseModal]);

    // Current question data
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100;

    return (
        <div className="self-assessment-page">
            {/* Hero Banner */}
            <div className="self-assessment-hero">
                <div className="hero-icon">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
                        <rect x="3" y="3" width="18" height="18" rx="3" fill="#7ac753" opacity="0.5" />
                        {/* <rect x="5" y="5" width="14" height="14" rx="2" fill="#7ac753" opacity="0.6" /> */}
                        <path d="M9 12l2 2 4-4" fill="none" stroke="#7ac753" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </div>
            </div>

            {/* Main Card */}
            <div className="self-assessment-card">
                <div className="card-content">
                    <h2 className="card-title">Your Gambling Habits</h2>
                    <p className="card-description">
                        Complete the NODS Self-Assessment - a quick 3-minute quiz with 10 questions - to better understand your current gambling habits.
                    </p>

                    <div className="card-actions">
                        <button
                            className="btn-start-assessment"
                            onClick={handleStartAssessment}
                            disabled={isLoadingAssessment}
                        >
                            Start Self-Assessment
                        </button>
                    </div>
                </div>
            </div>

            {/* Previous Results Section (if available) */}
            {previousResult && (
                <div className="previous-results-card">
                    <div className="card-content">
                        <h3 className="results-title">Your Previous Assessment</h3>
                        <div className="results-summary">
                            <div className="result-score">
                                <span className="score-label">Score</span>
                                <span className="score-value">{previousResult.score}/10</span>
                            </div>
                            <div className="result-date">
                                <span className="date-label">Completed</span>
                                <span className="date-value">
                                    {new Date(previousResult.completedAt).toLocaleDateString()}
                                </span>
                            </div>
                        </div>
                        <p className="results-note">
                            You can retake the assessment at any time to track changes in your gambling habits.
                        </p>
                    </div>
                </div>
            )}

            {/* Help Resources */}
            {/* <div className="help-resources-card">
                <div className="card-content">
                    <h3 className="resources-title">Need Help?</h3>
                    <p className="resources-description">
                        If you're concerned about your gambling habits, help is available. Visit our{" "}
                        <Link to="/responsible-gambling/faq" className="text-link">FAQ</Link>{" "}
                        for more information or explore our{" "}
                        <Link to="/responsible-gambling/self-exclusion" className="text-link">Self-Exclusion</Link>{" "}
                        options.
                    </p>
                </div>
            </div> */}

            {/* Assessment Modal */}
            <Modal isOpen={isModalOpen} onClose={handleCloseModal} maxWidth={520}>
                <div className="assessment-modal">
                    {!showResults ? (
                        <>
                            {/* Question Header */}
                            <div className="modal-header">
                                <div className="modal-title">
                                    <span className="modal-icon">
                                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                            <rect x="3" y="3" width="18" height="18" rx="3" fill="currentColor" opacity="0.3" />
                                            <path d="M9 12l2 2 4-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </span>
                                    Self-Assessment
                                </div>
                                <button className="modal-close" onClick={handleCloseModal}>
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                                    </svg>
                                </button>
                            </div>

                            {/* Progress Bar */}
                            <div className="modal-progress">
                                <div className="progress-info">
                                    <span>Question {currentQuestionIndex + 1} of {ASSESSMENT_QUESTIONS.length}</span>
                                </div>
                                <div className="progress-bar-container">
                                    <div
                                        className="progress-bar"
                                        style={{ width: `${progress}%` }}
                                    />
                                </div>
                            </div>

                            {/* Question Body */}
                            <div className="modal-body">
                                <p className="question-text">
                                    {currentQuestion.question}
                                </p>

                                <div className="answer-buttons">
                                    <button
                                        className={`btn-answer ${answers[currentQuestion.id] === "yes" ? "selected" : ""}`}
                                        onClick={() => handleAnswer("yes")}
                                    >
                                        Yes
                                    </button>
                                    <button
                                        className={`btn-answer ${answers[currentQuestion.id] === "no" ? "selected" : ""}`}
                                        onClick={() => handleAnswer("no")}
                                    >
                                        No
                                    </button>
                                </div>
                            </div>

                            {/* Navigation */}
                            <div className="modal-footer">
                                <button
                                    className="btn-nav btn-previous"
                                    onClick={handlePrevious}
                                    disabled={currentQuestionIndex === 0}
                                >
                                    Previous
                                </button>
                                <span className="question-counter">
                                    {currentQuestionIndex + 1} / {ASSESSMENT_QUESTIONS.length}
                                </span>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Results Header */}
                            <div className="modal-header">
                                <div className="modal-title">
                                    <span className="modal-icon">
                                        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                        </svg>
                                    </span>
                                    Your Results
                                </div>
                                <button className="modal-close" onClick={handleCloseModal}>
                                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
                                    </svg>
                                </button>
                            </div>

                            {/* Results Body */}
                            <div className="modal-body results">
                                {(() => {
                                    const score = calculateScore();
                                    const result = getResultMessage(score);
                                    return (
                                        <>
                                            <div className={`result-badge ${result.severity}`}>
                                                <span className="result-score">{score}/10</span>
                                            </div>
                                            <h3 className="result-title">{result.title}</h3>
                                            <p className="result-message">{result.message}</p>
                                        </>
                                    );
                                })()}
                            </div>

                            {/* Results Footer */}
                            <div className="modal-footer results">
                                <button
                                    className="btn-submit-results"
                                    onClick={handleSubmitResults}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? "Saving..." : "Save & Close"}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </Modal>
        </div>
    );
};

export default SelfAssessment;
