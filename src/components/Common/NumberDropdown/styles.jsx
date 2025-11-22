import styled from "styled-components";

export const StyledNumberDropdown = styled.div`
  position: relative;
  display: inline-block;

  .dropdown-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 4px 12px;
    border-radius: 4px;
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    border: none;
    cursor: pointer;
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    font-style: normal;
    line-height: 14.4px;
    box-shadow: 0px 0px 4.86207px rgba(132, 23, 201, 0.25),
      inset 0px 1.62069px 3.24138px #C9FFB1,
      inset 0px -1.62069px 0px #48AE25;
    transition: all 0.2s ease;

    &:hover {
      filter: brightness(110%);
    }

    .dropdown-value {
      color: #fff;
      font-weight: 600;
    }

    .dropdown-caret {
      font-size: 10px;
      color: #fff;
      transition: transform 0.2s ease;
      display: inline-flex;
      align-items: center;

      &.open {
        transform: rotate(180deg);
      }
    }
  }

  .dropdown-menu {
    position: absolute;
    top: calc(100% + 4px);
    right: 0;
    // background: #1F2330;
    background: linear-gradient(80deg, rgba(32, 19, 82, 0.65) -286.88%, rgba(47, 82, 43, 0.65) -160.81%, rgba(32, 36, 31, 0.65) 121.8%, rgba(75, 15, 117, 0.65) 233.75%);
    border-radius: 6px;
    box-shadow: 0px 5px 8px 0px rgba(0, 0, 0, 0.25);
    min-width: 60px;
    z-index: 100;
    overflow: hidden;
    border: 1px solid rgba(203, 215, 255, 0.1);
  }

  .dropdown-option {
    display: block;
    width: 100%;
    padding: 8px 12px;
    text-align: center;
    background: transparent;
    border: none;
    color: #B1B6C6;
    font-size: 12px;
    font-weight: 500;
    cursor: pointer;
    transition: background 0.2s ease;

    &:hover {
      background: rgba(203, 215, 255, 0.055);
      color: #fff;
    }

    &.active {
      background: rgba(0, 255, 133, 0.1);
      color: #00ff85;
    }

    &:not(:last-child) {
      border-bottom: 1px solid rgba(203, 215, 255, 0.1);
    }
  }
`;

