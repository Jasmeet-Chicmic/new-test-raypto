import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import "./ConfirmationModal.css";
import PropTypes from "prop-types";

/**
 * ConfirmationModal - A reusable confirmation dialog component with i18n support.
 *
 * @param {boolean} isOpen - Controls modal visibility
 * @param {function} onClose - Callback when modal is closed/cancelled
 * @param {function} onConfirm - Callback when confirm button is clicked
 * @param {string} title - Modal title (optional, defaults to translated "Confirm")
 * @param {string} message - The confirmation message to display
 * @param {string} confirmText - Text for confirm button (optional, defaults to translated "Confirm")
 * @param {string} cancelText - Text for cancel button (optional, defaults to translated "Cancel")
 * @param {boolean} isLoading - Show loading state on confirm button
 * @param {boolean} isDanger - Use danger styling for confirm button
 */
const ConfirmationModal = ({
    isOpen = false,
    onClose,
    onConfirm,
    title,
    message,
    confirmText,
    cancelText,
    isLoading = false,
    isDanger = false,
    showCloseButton = true,
}) => {
    const { t } = useTranslation();

    if (!isOpen) {
        return null;
    }

    

    const handleConfirm = () => {
        onConfirm?.();
    };

    const handleCancel = () => {
        if (!isLoading) {
            onClose?.();
        }
    };

    return (
        <div className="confirmation-modal-overlay" >
            <div className="confirmation-modal-content">
                <div className="confirmation-modal-header">
                    <h2 className="confirmation-modal-title">
                        {title || t("confirmationModal.defaultTitle")}
                    </h2>
                  {showCloseButton&&  <button
                        type="button"
                        className="confirmation-modal-close-btn"
                        onClick={handleCancel}
                        disabled={isLoading}
                        aria-label={t("confirmationModal.close")}
                    >
                        <X size={18} />
                    </button>}
                </div>

                <p className="confirmation-modal-message">{message}</p>

                <div className="confirmation-modal-buttons">
                    {/* <button
                        type="button"
                        className="confirmation-modal-cancel-btn"
                        onClick={handleCancel}
                        disabled={isLoading}
                    >
                        {cancelText || t("confirmationModal.cancel")}
                    </button> */}
                    <button
                        type="button"
                        className={`confirmation-modal-confirm-btn ${isDanger ? "danger" : ""}`}
                        onClick={handleConfirm}
                        disabled={isLoading}
                    >
                        {isLoading && <div className="confirmation-modal-spinner" />}
                        {confirmText || t("confirmationModal.confirm")}
                    </button>
                </div>
            </div>
        </div>
    );
};

ConfirmationModal.propTypes = {
    isOpen: PropTypes.bool,
    onClose: PropTypes.func,
    onConfirm: PropTypes.func,
    title: PropTypes.string,
    message: PropTypes.string,
    confirmText: PropTypes.string,
    cancelText: PropTypes.string,
    isLoading: PropTypes.bool,
    isDanger: PropTypes.bool,
    showCloseButton: PropTypes.bool,
};

export default ConfirmationModal;
