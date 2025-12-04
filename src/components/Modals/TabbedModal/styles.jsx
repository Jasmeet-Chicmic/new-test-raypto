import styled from "styled-components";

export const StyledTabbedModal = styled.div`
  .tabbed-modal-content {
    padding: 0 24px 24px;
    color: #ffffff;
  }

  .tabs-header {
    display: flex;
    gap: 8px;
    margin-bottom: 15px;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid #667066;
    border-radius: 6px;
    padding: 10px 16px;
  }

  .tab-button {
    flex: 1;
    padding: 8px 16px;
    background: transparent;
    border: none;
    color: rgba(122, 199, 83, 1);
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    border-radius: 6px;

    &:hover {
      // color: rgba(255, 255, 255, 0.8);
      // background: rgba(122, 199, 83, 0.05);
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
      color: #fff;
      text-shadow: 0px 2px 3px rgba(45, 114, 13, 0.6);
    }

    &.active {
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
      border-radius: 6px;
      color: #fff;
      text-shadow: 0px 2px 3px rgba(45, 114, 13, 0.6);
      
      // &::after {
      //   content: "";
      //   position: absolute;
      //   bottom: -1px;
      //   left: 0;
      //   right: 0;
      //   height: 2px;
      //   background: #7AC753;
      //   box-shadow: 0 0 10px rgba(122, 199, 83, 0.5);
      // }
    }
  }

  .tab-content {
    min-height: 300px;
    max-height: 500px;
    overflow-y: auto;
    padding: 0 0 16px 0;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.6;

    /* Custom scrollbar */
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: rgba(122, 199, 83, 0.05);
      border-radius: 3px;
    }

    &::-webkit-scrollbar-thumb {
      background: rgba(122, 199, 83, 0.3);
      border-radius: 3px;
      
      &:hover {
        background: rgba(122, 199, 83, 0.5);
      }
    }

    h3 {
      color: #7AC753;
      font-size: 18px;
      font-weight: 700;
      margin-bottom: 16px;
    }

    p {
      margin-bottom: 12px;
      font-size: 16px;
      color: rgba(151, 181, 136, 1);
    }

    .highlight-box {
      background: rgba(122, 199, 83, 0.1);
      border: 1px solid rgba(122, 199, 83, 0.3);
      border-radius: 8px;
      padding: 8px;
      margin: 0px 0;
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid #667066;
      border-radius: 6px;
      p{
        font-size: 16px;
        color: rgba(151, 181, 136, 1);
        &:last-child{
          margin-bottom: 0;
        }
      }
      li{
        font-size: 16px;
        color: rgba(151, 181, 136, 1);
        list-style: disc;
        margin-bottom: 0px;
      }
    }

    .learn-more-btn {
      display: block;
      margin: 12px auto 0;
      color: #7AC753;
      font-size: 18px;
      font-weight: 800;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.3s ease;
      text-align: center;

      &:hover {
        // transform: translateY(-2px);
        color: #7AC753;
        filter: brightness(120%);
      }
    }
  }

  @media (max-width: 768px) {
    .tabbed-modal-content {
      padding: 16px;
    }

    .tab-button {
      padding: 10px 12px;
      font-size: 12px;
    }

    .tab-content {
      min-height: 250px;
      max-height: 400px;
    }
  }
`;
