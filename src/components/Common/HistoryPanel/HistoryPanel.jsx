import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import "./HistoryPanel.css";

const HistoryPanel = ({ 
  history = [], 
  maxItems = 7,
  renderItem,
  className = "",
  containerClassName = "",
  itemClassName = "",
  emptyMessage = null,
}) => {
  const displayHistory = useMemo(() => history.slice(-maxItems), [history, maxItems]);

  if (displayHistory.length === 0) {
    return emptyMessage;
  }

  const defaultRenderItem = (item) => {
    // Default: show value if available, otherwise show multiplier
    if (item.value !== undefined) {
      return item.value.toFixed(2);
    }
    if (item.multiplier !== undefined) {
      return `${item.multiplier.toFixed(2)}×`;
    }
    return item.label || String(item);
  };

  return (
    <div className={`history-panel ${className}`}>
      <motion.div 
        layout
        className={`history-container ${containerClassName}`}
      >
        <AnimatePresence mode="popLayout">
          {displayHistory.map((item, index) => {
            const isWin = item.didWin;
            const baseClasses = isWin ? "history-win" : "history-loss";
            
            return (
              <motion.div
                key={item.id || index}
                layout
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 0 }}
                transition={{
                  opacity: { duration: 0.3 },
                  x: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
                  layout: { duration: 0.4, ease: [0.4, 0, 0.2, 1] }
                }}
                className={`history-item ${baseClasses} ${itemClassName}`}
              >
                <span className="history-value">
                  {renderItem ? renderItem(item, index) : defaultRenderItem(item)}
                </span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

HistoryPanel.propTypes = {
  history: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      value: PropTypes.number,
      multiplier: PropTypes.number,
      didWin: PropTypes.bool,
      label: PropTypes.string,
    })
  ),
  maxItems: PropTypes.number,
  renderItem: PropTypes.func,
  className: PropTypes.string,
  containerClassName: PropTypes.string,
  itemClassName: PropTypes.string,
  emptyMessage: PropTypes.node,
};

export default HistoryPanel;

