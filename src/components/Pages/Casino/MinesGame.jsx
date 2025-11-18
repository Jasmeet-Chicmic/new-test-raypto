import React from "react";
import styled from "styled-components";

const Wrapper = styled.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 16px 0;
  color: #ffffff;

  h1 {
    font-size: 32px;
    line-height: 1.2;
    margin: 0;
  }

  p {
    margin: 0;
    color: #b1b6c6;
    font-size: 16px;
  }
`;

const MinesGame = () => (
  <Wrapper>
    <h1>Mines</h1>
    <p>The Mines experience will be available here soon.</p>
  </Wrapper>
);

export default MinesGame;

