import React from "react";
import PropTypes from "prop-types";
import "./DiceHistoryPanel.css";

const DiceHistoryPanel = ({ history = [], maxItems = 7 }) => {
  const displayHistory = history.slice(-maxItems);

  if (displayHistory.length === 0) {
    return null;
  }

  return (
    <div className="dice-history-panel absolute w-full h-[50px] items-center justify-center top-0">
      <div className="dice-history-container absolute flex gap-2 right-0 items-end justify-end flex-row">
        {displayHistory.map((item, index) => {
          const isWin = item.didWin;
          return (
            <div
              key={item.id || index}
              className={`dice-history-item ${isWin ? "dice-history-win dice-animate-slide-odd" : "dice-history-loss dice-animate-slide-even"}`}
            >
              <span className="dice-history-value">{item.value.toFixed(2)}</span>
            </div>
          );
        })}
      </div>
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

