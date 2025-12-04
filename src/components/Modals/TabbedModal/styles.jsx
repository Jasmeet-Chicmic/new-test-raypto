import styled from "styled-components";

export const StyledTabbedModal = styled.div`
  .tabbed-modal-content {
    padding: 24px;
    color: #ffffff;
  }

  .tabs-header {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    border-bottom: 1px solid rgba(122, 199, 83, 0.2);
  }

  .tab-button {
    flex: 1;
    padding: 12px 20px;
    background: transparent;
    border: none;
    color: rgba(255, 255, 255, 0.6);
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    text-transform: uppercase;
    letter-spacing: 0.5px;

    &:hover {
      color: rgba(255, 255, 255, 0.8);
      background: rgba(122, 199, 83, 0.05);
    }

    &.active {
      color: #7AC753;
      
      &::after {
        content: "";
        position: absolute;
        bottom: -1px;
        left: 0;
        right: 0;
        height: 2px;
        background: #7AC753;
        box-shadow: 0 0 10px rgba(122, 199, 83, 0.5);
      }
    }
  }

  .tab-content {
    min-height: 300px;
    max-height: 500px;
    overflow-y: auto;
    padding: 16px 0;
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
      font-size: 14px;
      color: rgba(255, 255, 255, 0.8);
    }

    .highlight-box {
      background: rgba(122, 199, 83, 0.1);
      border: 1px solid rgba(122, 199, 83, 0.3);
      border-radius: 8px;
      padding: 16px;
      margin: 16px 0;
    }

    .learn-more-btn {
      display: inline-block;
      margin-top: 16px;
      padding: 10px 24px;
      background: rgba(122, 199, 83, 0.2);
      border: 1px solid rgba(122, 199, 83, 0.4);
      border-radius: 6px;
      color: #7AC753;
      font-size: 14px;
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        background: rgba(122, 199, 83, 0.3);
        border-color: rgba(122, 199, 83, 0.6);
        transform: translateY(-2px);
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
