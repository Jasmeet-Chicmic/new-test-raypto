import styled from "styled-components";

export const StyleAccountTabs = styled.div`
  display: flex;
  -webkit-box-align: center;
  align-items: center;
  column-gap: 6px;
  max-width: 100%;
  margin-bottom: 12px;
  background: linear-gradient(90deg, rgba(87, 142, 74, 0.15) 0%, rgba(123, 130, 122, 0.15) 100%);
  border: 1px solid #355421;
  // box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  backdrop-filter: blur(35px);
  border-radius: 6px;
  padding: 8px 8px;

  
  .container-tabs {
    flex: 1 1 0%;
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    gap: 12px;
    white-space: nowrap;
    overflow: auto hidden;
    scrollbar-width: none; /* Firefox */
    -ms-overflow-style: none; /* Internet Explorer 10+ */
  }

  .tab {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    height: 40px;
    min-height: 40px;
    padding: 0px 16px;
    border-radius: 8px;
    transition: all 0.1s ease 0s;
    cursor: pointer;
    user-select: none;
    color: #97B588;
    font-weight: 600;
    font-style: normal;
    font-size: 14px;
  }

  .active {
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    text-shadow: 0px 2px 4px #2D720D99;
    color: #ffffff;
    // text-shadow: rgb(255, 93, 0) 0px 0px 10px;
  }
`;
