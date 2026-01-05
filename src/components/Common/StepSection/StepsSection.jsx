import React from "react";
import { StyledStepSection } from "./StyledStepSection";
import PropTypes from "prop-types";
const StepsSection = ({ steps, className, hasMarginBottom = false }) => {
  return (
    <StyledStepSection
      style={{
        paddingTop: "0px",
        paddingBottom: "0px",
        marginBottom: hasMarginBottom ? "36px" : "0",
      }}
      className={className || ""}
    >
      <div className="class-1">
        <div className="class-2">
          {steps.map((step) => (
            <div className="step-account">
              <div className="step-content">
                <div className="step-number">{step.number}</div> {step.text}
              </div>
            </div>
          ))}
        </div>
      </div>
    </StyledStepSection>
  );
};

StepsSection.propTypes = {
  steps: PropTypes.array.isRequired,
  className: PropTypes.string,
  hasMarginBottom: PropTypes.bool,
};

export default StepsSection;
