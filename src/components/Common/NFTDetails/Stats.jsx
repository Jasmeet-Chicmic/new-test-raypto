import React from "react";
import { StyleStats } from "./styles";
import PropTypes from "prop-types";
const Stats = ({ stats }) => {
  return (
    <StyleStats>
      {stats.map((stat, index) => (
        <div className="stat-container">
          <div className="title">{stat.title}</div>
          <div className="value-container">
            <div className="value">{stat.value}</div>
          </div>
        </div>
      ))}
    </StyleStats>
  );
};
Stats.propTypes = {
 stats: PropTypes.array,
};
export default Stats;
