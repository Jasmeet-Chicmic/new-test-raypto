import styled from "styled-components";

export const StyledNavigationHeader = styled.div`
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  column-gap: 6px;
  max-width: 100%;
  margin-block: 24px;

  .active {
    color:#ffffff;
    text-shadow: rgb(0, 0, 0) 0px 0px 10px;
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    gap: 4px;
  }

  .active-icon {
    filter: drop-shadow(rgb(255, 93, 0) 0px 0px 6px);
  }

  .active.with-icon img {
      filter: invert(1);
  }

  .content-wrapper {
    flex: 1 1 0%;
    display: flex;
    scrollbar-width: none;
    -webkit-box-align: center;
    align-items: center;
    gap: 12px;
    white-space: nowrap;
    overflow: auto hidden;
    // background: linear-gradient(270.86deg, rgba(32, 19, 82, 0.65) -34.88%, rgba(47, 82, 43, 0.65) 11.84%, rgba(32, 36, 31, 0.65) 116.59%, rgba(75, 15, 117, 0.65) 158.08%);
    background: linear-gradient(90deg, #232C21 0%, #2A4127 49.52%, #2D4D2A 79.28%, #2C4434 100%);
    border: 1px solid rgba(74, 175, 39, 0.5);
    border-radius: 10px;
    padding:8px;
    a{
      display: flex;
      flex:1;
      -webkit-box-align: center;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
  }
`;

export const StyledNavHeaderBtn = styled.div`
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  justify-content: center;
  height: 45px;
  min-height: 45px;
  gap: 5px;
  padding: 0px 16px;
  // border-radius: 8px;
  transition: all 0.1s ease 0s;
  font-size: 14px;
  user-select: none;
  cursor: pointer;
  // background: rgba(203, 215, 255, 0.075);
  color:#7AC753;
  text-transform: none;
  font-weight: 500;
  font-style: normal;
  flex:1;
  
  .btn-icon {
    margin: 0px 8px 0px -1px;
  }
`;
