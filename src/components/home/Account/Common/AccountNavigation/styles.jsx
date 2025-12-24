import styled from "styled-components";

export const StyleAccountNavigation = styled.div`
  display: flex;
  flex-direction: row;
  // flex-wrap: wrap;
  gap: 10px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;

  a {
    width: 100%;
    text-decoration: none;
  }

  .nav-link {
    display: flex;
    width: 100%;
    padding: 10px 16px;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    border-radius: 8px;
    color: #fff;
    font-size: 16px;
    font-weight: 700;
    font-style: normal;
    line-height: 19px;

    &:hover {
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
      border-radius: 6px;
      .nav-text{
        color: #ffffff;
      }
      img, svg{
        filter: brightness(100) contrast(100);
      }
    }
  }

  .active-link {
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
    box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
    border-radius: 6px;
  }

  .nav-item p {
    display: flex;
  }

  .nav-icon {
    width: 19px;
    height: 19px;
    color: #97B588;
  }

  .nav-text {
    color: #97B588;
    font-size: 14px;
    margin: 0 15px;
    font-style: normal;
    font-weight: 400;
    line-height: 16.8px;
    display:flex;
    align-items: center;
  }

  .active {
    color: #ffffff;
    // text-shadow: rgb(255, 93, 0) 0px 0px 8px;
  }

  .active-icon {
    // filter: drop-shadow(rgb(255, 93, 0) 0px 0px 6px);
    color: #fff;
  }

  @media (min-width: 440px) {
    a {
      width: auto;
    }
  }

  @media (min-width: 991px) {
    flex-direction: column;
    gap: 8px;

    .nav-link {
      // width: 165px;
      // margin: 8px 0;
    }
  }
`;
