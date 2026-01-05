import React from "react";
import { Link } from "react-router-dom";
import { StyleTableCard } from "./styles";
import PropTypes from "prop-types";
const TableCard = ({ card }) => {
  return (
    <StyleTableCard image={card.img}>
      <td className="avatar-container">
        <div>
          <Link to={card.url}>
            <div className="avatar-img"></div>
          </Link>
          <Link to={card.url}>{card.name}</Link>
        </div>
      </td>
      <td className="amount-range" style={{ color: "rgb(177, 182, 198)" }}>
        <div>{card.amountRange}</div>
      </td>
      <td
        className="amount-range fee-style"
        style={{ color: "rgb(177, 182, 198)" }}
      >
        <div>{card.fee}</div>
      </td>
    </StyleTableCard>
  );
};

TableCard.propTypes = {
  card: PropTypes.object.isRequired,
};

export default TableCard;
