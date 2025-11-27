import styled from "styled-components";

export const StyledSearchContent = styled.div`
  .content-container {
    width: 100%;
    padding: 32px;
  }

  .div-container {
    display: flex;
    align-items: flex-start;
  }

  .game-container {
    flex: 1 1 0%;
    min-width: 0px;

    .title {
      display: flex;
      -webkit-box-align: center;
      align-items: center;
      margin-bottom: 24px;
      color: rgb(255, 255, 255);
      text-transform: uppercase;
      word-break: break-word;
      gap: 12px;
      font-size: 22px;
      font-weight: 800;
      font-style: normal;
    }
  }
`;

export const StyledModalSidebar = styled.div`
  border-radius: 8px;
  background: rgba(203, 215, 255, 0.03);
  width: 190px;
  margin-right: 32px;
  position: sticky;
  top: 32px;

  .option {
    display: flex;
    -webkit-box-align: center;
    align-items: center;
    padding: 0px 12px 0px 6px;
    height: 40px;
    min-height: 40px;
    transition: all 0.1s ease 0s;
    color: rgb(177, 182, 198);
    font-size: 14px;
    font-weight: 500;
    font-style: normal;
    cursor: pointer;
    user-select: none;

    &:hover {
      // background: rgba(203, 215, 255, 0.03);
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
      border-radius: 6px;
      text-shadow: 0px 2px 4px rgba(45, 114, 13, 0.6);
      color: rgba(255,255,255,1);
    }

    .active-icon {
      // filter: drop-shadow(rgb(255, 93, 0) 0px 0px 6px);
    }

    &:first-of-type {
      border-radius: 8px 8px 0px 0px;
    }
    &:last-of-type {
      border-radius: 0px 0px 8px 8px;
    }

    .icon {
      display: flex;
      -webkit-box-pack: center;
      justify-content: center;
      width: 40px;
      min-width: 40px;

      svg {
        fill: currentcolor;
        width: 17px;
        min-width: 17px;
        height: auto;
      }
    }
  }

  .active {
    // background: rgba(203, 215, 255, 0.03);
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
    color: rgba(255,255,255,1) !important;
    text-shadow: 0px 2px 4px rgba(45, 114, 13, 0.6);

    // text-shadow: rgb(255, 93, 0) 0px 0px 8px;
  }
`;

export const StyledSearchTrigger = styled.button`
  border: none;
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  min-width: 60px;
  width: 60px;
  height: 40px;
  padding: 4px;
  border-radius: 999px;
  cursor: pointer;
  font-size: 0.95rem;
  font-weight: 500;
  transition: width 0.3s ease, padding 0.2s ease;
  background: rgba(27, 30, 26, 1);
  color: rgba(151, 181, 136, 0.5);
  border: 1px solid rgba(81, 255, 132, 0.15);

  &.expanded {
    width: 220px;
    // width: 100%;
    padding: 0px 0 0 15px;
  }

  input {
    flex: 1;
    border: none;
    background: transparent;
    color: #d0e0cc;
    height:30px;
    font-size: 0.92rem;
    opacity: 0;
    width: 0;
    // position: absolute;
    outline: none;
    transition: width 0.25s ease, opacity 0.25s ease;

    &::placeholder {
      color: rgba(151, 181, 136, 0.6);
    }
  }

  &.expanded input {
    width: 100%;
    opacity: 1;
  }

  .search-icon {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 1px solid rgba(92, 255, 135, 0.5);
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(270.86deg, #201352 -34.88%, #2F522B 11.84%, #20241F 116.59%, #4B0F75 158.08%);
    border: 1px solid rgba(74, 175, 39, 0.5);
    border-radius: 50px;
    cursor: pointer;

    img {
      width: 16px;
      height: 16px;
      object-fit: contain;
    }
  }
`;
