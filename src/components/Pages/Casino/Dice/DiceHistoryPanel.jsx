import React from "react";
import PropTypes from "prop-types";
import HistoryPanel from "../../../Common/HistoryPanel";

const DiceHistoryPanel = ({ history = [], maxItems = 7 }) => {
  const renderItem = (item) => {
    return item.value.toFixed(2);
  };

  return (
    <HistoryPanel
      history={history}
      maxItems={maxItems}
      renderItem={renderItem}
      className="mr-1 absolute w-full h-[50px] items-center justify-center top-0"
      containerClassName="absolute flex gap-2 right-0 items-end justify-end flex-row w-full"
    />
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

