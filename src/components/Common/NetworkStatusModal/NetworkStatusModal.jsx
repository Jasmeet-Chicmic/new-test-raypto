import React from "react";
import styled from "styled-components";
import useNetworkStatus from "../../../hooks/useNetworkStatus";



const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  overflow: hidden;
  overscroll-behavior: contain;
  touch-action: none;
`;

const ModalContent = styled.div`
  background: linear-gradient(180deg, #1a1f1a 0%, #0d110d 100%);
  border: 1px solid rgba(122, 199, 83, 0.3);
  border-radius: 16px;
  padding: 40px;
  max-width: 400px;
  width: 90%;
  text-align: center;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);

  .icon-container {
    width: 80px;
    height: 80px;
    margin: 0 auto 24px;
    background: rgba(255, 100, 100, 0.1);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 40px;
      height: 40px;
      color: #ff6464;
    }
  }

  h2 {
    color: #ffffff;
    font-size: 24px;
    font-weight: 700;
    margin: 0 0 12px;
  }

  p {
    color: #97b588;
    font-size: 14px;
    line-height: 1.6;
    margin: 0 0 24px;
  }

  .retry-button {
    background: var(--grad-green);
    border: none;
    border-radius: 8px;
    color: #000;
    font-size: 14px;
    font-weight: 600;
    padding: 12px 32px;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(122, 199, 83, 0.4);
    }

    &:active {
      transform: translateY(0);
    }
  }

  .status-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    background: #ff6464;
    border-radius: 50%;
    margin-right: 8px;
    animation: pulse 1.5s ease-in-out infinite;
  }

  @keyframes pulse {
    0%, 100% {
      opacity: 1;
    }
    50% {
      opacity: 0.4;
    }
  }
`;

const WifiOffIcon = () => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="1" y1="1" x2="23" y2="23" />
        <path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55" />
        <path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39" />
        <path d="M10.71 5.05A16 16 0 0 1 22.58 9" />
        <path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88" />
        <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
        <line x1="12" y1="20" x2="12.01" y2="20" />
    </svg>
);

/**
 * NetworkStatusModal - A modal that appears when the user loses internet connectivity.
 * It automatically hides when the connection is restored.
 * 
 * Usage: Add <NetworkStatusModal /> at the root of your app (e.g., in App.jsx)
 */
const NetworkStatusModal = () => {
    const { isOffline } = useNetworkStatus();

    const handleRetry = () => {
        // Attempt to reload the page to check connection
        window.location.reload();
    };

    if (!isOffline) {
        return null;
    }

    return (
        <ModalOverlay>
            <ModalContent>
                <div className="icon-container">
                    <WifiOffIcon />
                </div>
                <h2>No Internet Connection</h2>
                <p>
                    <span className="status-dot" />
                    You appear to be offline. Please check your internet connection and try again.
                </p>
                <button className="retry-button" onClick={handleRetry}>
                    Retry Connection
                </button>
            </ModalContent>
        </ModalOverlay>
    );
};

export default NetworkStatusModal;
