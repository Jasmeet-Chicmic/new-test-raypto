import styled from "styled-components";

export const StyledOpenedSidebar = styled.div`
  width: 256px;
  height: calc(100vh - 60px);
  flex: 0 0 auto;
  // background: #1a1d29;
  top: 0px;
  left: 0;
  scroll-padding-top: 9rem;

  position: fixed;
  z-index: 10;
  transform: translateZ(0px);

  /* Define the common styles */

  .sidebar-content {
    display: flex;
    flex-direction: column;
    // padding: 20px 16px;
    // height: 100%;
    background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%) !important;
    border: 1px solid #355421;
    backdrop-filter: blur(35px);
    box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
    overflow: hidden auto;
    margin-top: 62px;
    height: calc(100vh - 62px);

    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background:#426e2c;
    }

    &::-webkit-scrollbar-thumb {
      border-radius: 6px;
      background: #7ac753;
    }
  }

  .other-text {
    color: #686d7b;
    font-size: 12px;
    font-style: normal;
    font-weight: 400;
    line-height: 14.4px;
    display: flex;
    margin-block: 12px;
  }

  .other-section {
    display: flex;
    flex-direction: column;
    padding:0px 0 16px;
  }

  .option-sidebar {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    height: 40px;
    min-height: 40px;
    border-radius: 8px;
    font-size: 15px;
    color: #97B588;
    font-weight: 600;
    font-family: "Inter", sans-serif;
    transition: all 0.1s ease 0s;
    padding-right: 6px; 
    font-style: normal;
    cursor: pointer;
    user-select: none;
    border-radius: 6px;

    &:hover {
      // background: rgba(203, 215, 255, 0.03);
      filter:brightness(110%);
    }
  }

  .opened-dropdown {
    // background: rgb(26, 29, 41) !important;
    // background:  linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%)!important;
  }

  .option-active {
    // background: rgba(203, 215, 255, 0.03);
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -2px 0px #48AE25;
    border-radius: 6px;
  }

  .numbers-spacer {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 8px;
  }

  .activated {
    // filter: drop-shadow(rgb(255, 93, 0) 0px 0px 6px);
    filter: 0px 2px 3px rgba(45, 114, 13, 0.6);
    color: rgb(255, 255, 193) !important; 
    font-style: normal;
    font-weight: 600;
    font-size: 15px;
    line-height: 18px;
    text-shadow:  0px 2px 3px rgba(45, 114, 13, 0.6);
  }

  .icon-img {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    min-width: 36px;
    height: 20px;
    margin-right: 2px;
    color: #b1b6c6;
  }

  .icon-arrow {
    width: 30px;
    height: 30px;
  }

  .info-text {
    width: 100%;
    font-size: 15px;
    font-style: normal;
    font-weight: 400;
    line-height: 16.8px;
  }

  .info-number {
    width: 46px;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 16.8px;
  }

  .count {
    width: 14px;
    color: #b1b6c6;
    font-size: 11px;
    font-style: normal;
    font-weight: 400;
    line-height: 13.2px;
  }

  .divider {
    min-height: 25px;
    margin-top: auto;
  }

  .payment {
    padding: 25px 20px;
    margin: 0px -16px -20px;
    background: rgba(203, 215, 255, 0.03);

    .payment-methods {
      display: flex;
      -webkit-box-align: center;
      align-items: center;
      -webkit-box-pack: justify;
      justify-content: space-between;
      margin-top: 20px;
      margin-left: -2px;
    }

    .buy-crypto {
      width: 100%;
      letter-spacing: 0.5px;
      padding: 0px 20px;

      color: rgb(255, 255, 255);
      background: rgba(203, 215, 255, 0.075);
    }
  }
`;

export const StyledClosedSidebar = styled.div`
  // sidebar-menu-closed
  height: calc(100vh - 0px);
  display: flex;
  flex-direction: column;
  align-items: center;
  // background: #1f2330;
  
  background: linear-gradient(270.03deg, rgba(17, 95, 0, 0.15) -154.88%, rgba(129, 129, 129, 0.15) -10.36%, rgba(64, 150, 45, 0.15) 155.58%);
  border: 1px solid #355421;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);

  width: 72px;
  position: fixed;
  top: 0px;
  z-index: 10;

  .menu-btn {
    padding: 0 10px;
    height: 62px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72px;
    cursor: pointer;
    background: transparent;
    border: none;
    user-select: none;

    &:hover {
      background: rgba(203, 215, 255, 0.03);
    }

    img {
      width: 24px;
      height: 24px;
    }
  }

  .sidebar-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 8px 0;
    flex: 1;

    &::-webkit-scrollbar {
      width: 4px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      border-radius: 2px;
      background: #7ac753;
    }
  }

  .section {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding-bottom: 8px;
  }

  .link {
    position: relative;
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    -webkit-box-pack: center;
    justify-content: center;
    width: 72px;
    height: 40px;
    cursor: pointer;
    user-select: none;

    &:hover {
      background: rgba(203, 215, 255, 0.03);
    }
  }

  .parent-option,
  .child-option {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 40px;
    cursor: pointer;
    user-select: none;
    text-decoration: none;
    transition: all 0.1s ease;

    &:hover {
      background: rgba(203, 215, 255, 0.03);
    }

    &.active {
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25),
        inset 0px 2px 4px #C9FFB1,
        inset 0px -2px 0px #48AE25;
      border-radius: 6px;
      filter: drop-shadow(0px 2px 3px rgba(45, 114, 13, 0.6));
    }

    img,
    svg {
      width: 24px;
      height: 24px;
      color: #7ac753;
    }

    &.active img,
    &.active svg {
      // filter: invert(1) sepia(1) saturate(0) brightness(200) drop-shadow(0px 2px 3px rgba(45, 114, 13, 0.6));
      color: rgb(255, 255, 193);
    }
  }

  .child-options {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    padding: 6px 0;
    gap: 4px;
  }

  .separator {
    width: 70%;
    height: 1px;
    border-top: 1px dashed rgba(122, 199, 83, 0.3);
    margin: 4px 0;
  }

  .section-separator {
    width: 70%;
    height: 1px;
    border-top: 1px dashed rgba(122, 199, 83, 0.3);
    margin: 10px 0;
  }

  .activated {
    filter: drop-shadow(rgba(45, 114, 13, 0.6) 0px 0px 6px);
    color: rgb(255, 255, 193);
    text-shadow: rgb(255, 93, 0) 0px 0px 8px;
    // filter: invert(1) sepia(1) saturate(0) brightness(200) drop-shadow(0px 2px 3px rgba(45, 114, 13, 0.6));
  }

  svg {
    color: #b1b6c6;
  }
`;
