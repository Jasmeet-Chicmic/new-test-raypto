import styled from "styled-components";

export const StyledGameInfoModal = styled.div`
  .game-info-modal-header {
    padding: 16px 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid rgba(122, 199, 83, 0.2);
    
    .header-title {
      display: flex;
      align-items: center;
      gap: 10px;
      color: #ffffff;
      font-size: 18px;
      font-weight: 600;
      
      .title-icon {
        width: 24px;
        height: 24px;
        color: #7AC753;
      }
    }
    
    .close-btn {
      cursor: pointer;
      opacity: 0.7;
      transition: opacity 0.2s;
      
      &:hover {
        opacity: 1;
      }
      
      img {
        width: 20px;
        height: 20px;
      }
    }
  }

  .game-info-modal-content {
    padding: 24px;
    color: #ffffff;
  }

  .tabs-header {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid #667066;
    border-radius: 6px;
    padding: 10px 16px;
  }

  .tab-button {
    flex: 1;
    padding: 10px 20px;
    background: transparent;
    border: none;
    color: rgba(122, 199, 83, 1);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    border-radius: 6px;

    &:hover {
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
      color: #fff;
      text-shadow: 0px 2px 3px rgba(45, 114, 13, 0.6);
    }

    &.active {
      background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
      box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #C9FFB1, inset 0px -4px 0px #48AE25;
      color: #fff;
      text-shadow: 0px 2px 3px rgba(45, 114, 13, 0.6);
    }
  }

  .tab-content {
    min-height: 250px;
    max-height: 450px;
    overflow-y: auto;
    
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
  }

  /* Rules Tab Styles */
  .rules-list {
    list-style: none;
    padding: 0;
    margin: 0;

    li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      padding: 12px 0;
      color: rgba(255, 255, 255, 0.85);
      font-size: 14px;
      line-height: 1.5;
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);

      &:last-child {
        border-bottom: none;
      }

      .rule-number {
        color: rgba(151, 181, 136, 1);
        font-weight: 600;
        min-width: 20px;
      }
    }
  }

  /* Betting Limits Tab Styles */
  .limits-header {
    display: flex;
    justify-content: space-between;
    padding: 12px 16px;
    background: transparent;
    color: rgba(151, 181, 136, 1);
    font-size: 12px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .limits-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .limit-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 14px 16px;
    background: rgba(0, 0, 0, 0.25);
    border-radius: 8px;
    transition: background 0.2s;

    &:hover {
      background: rgba(0, 0, 0, 0.35);
    }

    .limit-value {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #ffffff;
      font-size: 14px;
      font-weight: 500;
      font-family: monospace;

      .currency-icon {
        width: 20px;
        height: 20px;
        border-radius: 50%;
      }
    }
  }

  @media (max-width: 768px) {
    .game-info-modal-content {
      padding: 16px;
    }

    .tab-button {
      padding: 8px 12px;
      font-size: 12px;
    }

    .limit-row {
      padding: 12px;
      
      .limit-value {
        font-size: 12px;
      }
    }
  }
`;
