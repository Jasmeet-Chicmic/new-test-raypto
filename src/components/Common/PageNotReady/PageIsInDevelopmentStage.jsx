import React from "react";
import { ReactComponent as NO_BETS_FOUND } from "../../../assets/images/no-bets-found.svg?react";
import { StyledNoBetsFound } from "../../Pages/Sports/Common/NoBetsFound/styles";

const PageIsInDevelopmentStage = () => {
  return (
    <StyledNoBetsFound>
      <div className="container">
        <div className="content-block" data-editor-id="emptyBetsBlock">
          <NO_BETS_FOUND />
          <div className="info-text">
            Page in Development Stage <br /> Come back later
          </div>
          <a href="/">
            <button
              className="button"
              data-editor-id="homePageButton"
              style={{ fontSize: "12px", padding: "7px 28px" }}
            >
              Go to home page
            </button>
          </a>
        </div>
      </div>
    </StyledNoBetsFound>
  );
};

export default PageIsInDevelopmentStage;
