import styled from "styled-components";

export const StyledDivider = styled.div`
  ${({ orientation, color, thickness, spacing }) => {
    if (orientation === "vertical") {
      return `
        width: ${thickness};
        height: 100%;
        border-left: ${thickness} solid ${color};
        margin: 0 ${spacing};
      `;
    }
    return `
      width: 100%;
      height: ${thickness};
      border-bottom: ${thickness} solid ${color};
      margin: ${spacing} 0;
    `;
  }}
`;

