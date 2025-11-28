import React, { useMemo } from "react";
import PropTypes from "prop-types";
import { motion, AnimatePresence } from "framer-motion";
import "./DiceHistoryPanel.css";

const DiceHistoryPanel = ({ history = [], maxItems = 7 }) => {
  const displayHistory = useMemo(() => history.slice(-maxItems), [history, maxItems]);

  if (displayHistory.length === 0) {
    return null;
  }

  return (
    <div className="mr-1 dice-history-panel absolute w-full h-[50px] items-center justify-center top-0">
      <motion.div 
        layout
        className="dice-history-container absolute flex gap-2 right-0 items-end justify-end flex-row w-full"
      >
        <AnimatePresence mode="popLayout">
          {displayHistory.map((item, index) => {
            const isWin = item.didWin;
            const baseClasses = isWin ? "dice-history-win" : "dice-history-loss";
            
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
                className={`dice-history-item ${baseClasses}`}
              >
                <span className="dice-history-value">{item.value.toFixed(2)}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

DiceHistoryPanel.propTypes = {
  history: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
      value: PropTypes.number.isRequired,
      didWin: PropTypes.bool.isRequired,
    })
  ),
  maxItems: PropTypes.number,
};

export default DiceHistoryPanel;

