import React, {useState, useCallback, useMemo} from "react";
import {Link} from "react-router-dom";
import {useTranslation} from "react-i18next";
import Modal from "../../../../Modals/Modal";
import {
 useGetSelfAssessmentQuery,
 useSubmitSelfAssessmentMutation,
} from "../../../../../store/api/responsibleGamblingApi";
import "./SelfAssessment.css";

// ============================================
// MOCK DATA FOR TESTING - Set to false to use real API
// ============================================
const ENABLE_MOCK_DATA = false;

const MOCK_PREVIOUS_RESULT = {
 score: 3,
 completedAt: "2025-12-20T14:30:00.000Z",
 answers: {1: "yes", 2: "no", 3: "yes", 4: "yes", 5: "no"},
};

/**
 * SelfAssessment Component
 * NODS Self-Assessment quiz for gambling habits.
 * Integrates with RTK Query API for data management.
 */
const SelfAssessment = () => {
 const {t} = useTranslation();

 // NODS Self-Assessment Questions
 const ASSESSMENT_QUESTIONS = useMemo(
  () => [
   {id: 1, question: t("responsibleGambling.selfAssessment.questions.0")},
   {id: 2, question: t("responsibleGambling.selfAssessment.questions.1")},
   {id: 3, question: t("responsibleGambling.selfAssessment.questions.2")},
   {id: 4, question: t("responsibleGambling.selfAssessment.questions.3")},
   {id: 5, question: t("responsibleGambling.selfAssessment.questions.4")},
   {id: 6, question: t("responsibleGambling.selfAssessment.questions.5")},
   {id: 7, question: t("responsibleGambling.selfAssessment.questions.6")},
   {id: 8, question: t("responsibleGambling.selfAssessment.questions.7")},
   {id: 9, question: t("responsibleGambling.selfAssessment.questions.8")},
   {id: 10, question: t("responsibleGambling.selfAssessment.questions.9")},
  ],
  [t]
 );

 // Modal state
 const [isModalOpen, setIsModalOpen] = useState(false);
 const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
 const [answers, setAnswers] = useState({});
 const [showResults, setShowResults] = useState(false);

 // RTK Query hooks
 const {data: assessmentResponse, isLoading: isLoadingAssessment} =
  useGetSelfAssessmentQuery();

 const [submitSelfAssessment, {isLoading: isSubmitting}] =
  useSubmitSelfAssessmentMutation();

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
 const handleAnswer = useCallback(
  (answer) => {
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
  },
  [currentQuestionIndex, ASSESSMENT_QUESTIONS]
 );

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
    title: t("responsibleGambling.selfAssessment.modal.results.lowRiskTitle"),
    message: t(
     "responsibleGambling.selfAssessment.modal.results.lowRiskMessage"
    ),
    severity: "low",
   };
  } else if (score <= 2) {
   return {
    title: t("responsibleGambling.selfAssessment.modal.results.lowRiskTitle2"),
    message: t(
     "responsibleGambling.selfAssessment.modal.results.lowRiskMessage2"
    ),
    severity: "low",
   };
  } else if (score <= 4) {
   return {
    title: t(
     "responsibleGambling.selfAssessment.modal.results.mediumRiskTitle"
    ),
    message: t(
     "responsibleGambling.selfAssessment.modal.results.mediumRiskMessage"
    ),
    severity: "medium",
   };
  } else {
   return {
    title: t("responsibleGambling.selfAssessment.modal.results.highRiskTitle"),
    message: t(
     "responsibleGambling.selfAssessment.modal.results.highRiskMessage"
    ),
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
 const progress =
  ((currentQuestionIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100;

 return (
  <div className="self-assessment-page">
   {/* Hero Banner */}
   <div className="self-assessment-hero">
    <div className="hero-icon">
     <svg viewBox="0 0 24 24" fill="currentColor" width="64" height="64">
      <rect
       x="3"
       y="3"
       width="18"
       height="18"
       rx="3"
       fill="#7ac753"
       opacity="0.5"
      />
      {/* <rect x="5" y="5" width="14" height="14" rx="2" fill="#7ac753" opacity="0.6" /> */}
      <path
       d="M9 12l2 2 4-4"
       fill="none"
       stroke="#7ac753"
       strokeWidth="2"
       strokeLinecap="round"
       strokeLinejoin="round"
      />
     </svg>
    </div>
   </div>

   {/* Main Card */}
   <div className="self-assessment-card">
    <div className="card-content">
     <h2 className="card-title">
      {t("responsibleGambling.selfAssessment.title")}
     </h2>
     <p className="card-description">
      {t("responsibleGambling.selfAssessment.description")}
     </p>

     <div className="card-actions">
      <button
       className="btn-start-assessment"
       onClick={handleStartAssessment}
       disabled={isLoadingAssessment}
      >
       {t("responsibleGambling.selfAssessment.startBtn")}
      </button>
     </div>
    </div>
   </div>

   {/* Previous Results Section (if available) */}
   {previousResult && (
    <div className="previous-results-card">
     <div className="card-content">
      <h3 className="results-title">
       {t("responsibleGambling.selfAssessment.previousResults.title")}
      </h3>
      <div className="results-summary">
       <div className="result-score">
        <span className="score-label">
         {t("responsibleGambling.selfAssessment.previousResults.score")}
        </span>
        <span className="score-value">{previousResult.score}/10</span>
       </div>
       <div className="result-date">
        <span className="date-label">
         {t("responsibleGambling.selfAssessment.previousResults.completed")}
        </span>
        <span className="date-value">
         {new Date(previousResult.completedAt).toLocaleDateString()}
        </span>
       </div>
      </div>
      <p className="results-note">
       {t("responsibleGambling.selfAssessment.previousResults.note")}
      </p>
     </div>
    </div>
   )}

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
           <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3"
            fill="currentColor"
            opacity="0.3"
           />
           <path
            d="M9 12l2 2 4-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
           />
          </svg>
         </span>
         {t("responsibleGambling.selfAssessment.modal.title")}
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
         <span>
          {t("responsibleGambling.selfAssessment.modal.questionCount", {
           current: currentQuestionIndex + 1,
           total: ASSESSMENT_QUESTIONS.length,
          })}
         </span>
        </div>
        <div className="progress-bar-container">
         <div className="progress-bar" style={{width: `${progress}%`}} />
        </div>
       </div>

       {/* Question Body */}
       <div className="modal-body">
        <p className="question-text">{currentQuestion.question}</p>

        <div className="answer-buttons">
         <button
          className={`btn-answer ${
           answers[currentQuestion.id] === "yes" ? "selected" : ""
          }`}
          onClick={() => handleAnswer("yes")}
         >
          {t("responsibleGambling.selfAssessment.modal.yes")}
         </button>
         <button
          className={`btn-answer ${
           answers[currentQuestion.id] === "no" ? "selected" : ""
          }`}
          onClick={() => handleAnswer("no")}
         >
          {t("responsibleGambling.selfAssessment.modal.no")}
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
         {t("responsibleGambling.selfAssessment.modal.previous")}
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
         {t("responsibleGambling.selfAssessment.modal.resultsTitle")}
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
         {isSubmitting
          ? t("responsibleGambling.selfAssessment.modal.saving")
          : t("responsibleGambling.selfAssessment.modal.saveAndClose")}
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
