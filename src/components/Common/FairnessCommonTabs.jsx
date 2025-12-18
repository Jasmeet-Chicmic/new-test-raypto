import React, { useState } from "react";
import styled from "styled-components";
import IMAGES from "../../assets/images";

const SeedsContainer = styled.div`
  .input-group {
    margin-bottom: 16px;
  }

  .input-label {
    display: block;
    font-size: 12px;
    color: #7AC753;
    font-weight: 500;
    margin-bottom: 8px;
  }

  .input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid #667066;
    border-radius: var(--r-sm);
    color: #7AC753;
    padding: 5px;
  }

  .input-field {
    flex: 1;
    padding: 5px 10px;
    background: transparent;
    border: none;
    color: #97B588;
    font-size: 14px;
    outline: none;
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      color: #97B588;
    }
  }

  .copy-btn {
    cursor: pointer;
    transition: all 0.2s;
    
    &:hover {
      filter : invert(1) saturate(100%) contrast(100%) brightness(100%);
    }
  }
    .rotate-text{
        font-size: 16px !important;
    }

  .change-btn{
    background: var(--grad-green);
    box-shadow: 0px 0px 5px rgba(132, 23, 201, 0.25), inset 0px 1.6259px 3.2518px #C9FFB1, inset 0px -3.2518px 0px #48AE25;
    border-radius: 5px;
    cursor: pointer;
    padding: 5px 20px;
    color: #ffffff;
    text-shadow: 0px 2px 4px rgba(132, 23, 201, 0.25);
    transition: all 0.2s;
    
    &:hover {
      filter : invert(1) saturate(100%) contrast(100%) brightness(100%);
    }
  }

  .rotate-btn {
    background: #7AC753;
    color: #000;
    border: none;
    border-radius: var(--r-sm);
    padding: 10px 20px;
    font-weight: 600;
    cursor: pointer;
    margin-top: 8px;
    transition: all 0.2s;
    
    &:hover {
      background: #8BD764;
    }
    
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .info-text {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 12px;
    line-height: 1.5;
  }
`;

const VerifyContainer = styled.div`
  .input-group {
    margin-bottom: 16px;
  }

  .input-label {
    display: block;
    font-size: 12px;
    color: #7AC753;
    font-weight: 500;
    margin-bottom: 8px;
  }

  .input-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid #667066;
    border-radius: var(--r-sm);
    color: #7AC753;
    padding: 5px;
  }

  .input-field, .select-field {
    flex: 1;
    padding: 5px 10px;
    background: transparent;
    border: none;
    color: #97B588;
    font-size: 14px;
    outline: none;
    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      color: #97B588;
    }
    &::placeholder {
        color: #97B588;
    }
  }
    .select-field {
    cursor: pointer;
    option {
      background: #1a1d2e;
      color: #fff;
    }
  }  

  .nonce-controls {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .nonce-input {
    flex: 1;
  }

  .nonce-btn {
    background: rgba(122, 199, 83, 0.2);
    border: 1px solid rgba(122, 199, 83, 0.4);
    border-radius: 4px;
    padding: 8px 12px;
    cursor: pointer;
    color: #7AC753;
    transition: all 0.2s;
    
    &:hover {
      background: rgba(122, 199, 83, 0.3);
    }
  }

  .verify-btn { 
    font-weight: 500;
    cursor: pointer;
    width: 100%;
    font-size: 16px;
    color: #97B588;
    transition: all 0.2s;
    
    &:hover {
    //   background: #8BD764;
    }
  }

  .info-message {
    text-align: center;
    color: rgba(255, 255, 255, 0.6);
    font-size: 13px;
    margin-top: 16px;
  }
  .rotate-seedbx{
    background: rgba(0, 0, 0, 0.2);
    border: 1px solid #667066;
    border-radius: var(--r-sm);
  }
`;

export const OverviewTab = ({ title, paragraphs = [], highlightContent, features = [], showLearnMore = false }) => {
    return (
        <div>
            <h3>{title}</h3>
            {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
            {highlightContent && (
                <div className="highlight-box">
                    {highlightContent}
                </div>
            )}
            {features.length > 0 && (
                <div className="highlight-box">
                    <p><strong>Game Features:</strong></p>
                    <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
                        {features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>
                </div>
            )}
            {showLearnMore && (
                <a className="learn-more-btn">
                    Learn More
                </a>
            )}
        </div>
    );
};

export const SeedsTab = ({
    activeClientSeed = "cb28cabe2d9bfd9f",
    activeServerSeed = "528cabe2d9bfd9fc528cabe2d9bfd9fc528cabe2d9bfd9fc",
    totalBets = "10",
    newClientSeed = "MzMzNjApAa",
    newServerSeedHashed = "528cabe2d9bfd9fc528cabe2d9bfd9fc528cabe2d9bfd9fc",
    infoMessage = "You need to finish the following games before you can rotate your seeed pair: Video Poker"
}) => {
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <SeedsContainer className="seed-container">
            <div className="input-group">
                <label className="input-label">Active Client Seed</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={activeClientSeed}
                        readOnly
                    />
                    <button className="copy-btn" onClick={() => copyToClipboard(activeClientSeed)}>
                        <img loading="lazy" height={18} width={16} src={IMAGES.CopyIcon} alt="copy" />
                    </button>
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">Active Server Seed (Hashed)</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={activeServerSeed}
                        readOnly
                    />
                    <button className="copy-btn" onClick={() => copyToClipboard(activeServerSeed)}>
                        <img loading="lazy" height={18} width={16} src={IMAGES.CopyIcon} alt="copy" />
                    </button>
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">Total Bets made with pair</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={totalBets}
                        readOnly
                    />
                </div>
            </div>

            <div className="rotate-seedbx bg-[rgba(0,0,0,0.2)] border border-[#667066] rounded-[6px] p-4">
                <div className="input-group">
                    <label className="input-label rotate-text">Rotate Seed Pair</label>
                    <label className="input-label" style={{ fontSize: '11px', marginTop: '4px' }}>New Client Seed:</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            className="input-field"
                            value={newClientSeed}
                            readOnly
                        />
                        <button className="change-btn">
                            Change
                        </button>
                    </div>
                </div>

                <div className="input-group">
                    <label className="input-label" style={{ fontSize: '11px' }}>New Client Seed (Hashed)</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            className="input-field"
                            value={newServerSeedHashed}
                            readOnly
                        />
                        <button className="copy-btn" onClick={() => copyToClipboard(newServerSeedHashed)}>
                            <img loading="lazy" height={18} width={16} src={IMAGES.CopyIcon} alt="copy" />
                        </button>
                    </div>
                </div>
            </div>

            {/* <button className="rotate-btn" disabled>
                Change
            </button> */}

            <p className="info-text flex justify-center items-center text-center text-[13px] text-[#97B588]">
                {infoMessage}
            </p>
        </SeedsContainer>
    );
};

export const VerifyTab = ({
    defaultGame = "Mines",
    gameSpecificFields = null,
    initialClientSeed = "",
    initialServerSeed = "",
    initialNonce = "0",
    infoMessage = "More inputs are required to verify result"
}) => {
    const [game, setGame] = useState(defaultGame);
    const [clientSeed, setClientSeed] = useState(initialClientSeed);
    const [serverSeed, setServerSeed] = useState(initialServerSeed);
    const [nonce, setNonce] = useState(initialNonce);

    return (
        <VerifyContainer>
            <p className="info-message">{infoMessage}</p>

            <div className="input-group">
                <label className="input-label">Game</label>
                <div className="input-wrapper">
                    <select
                        className="select-field"
                        value={game}
                        onChange={(e) => setGame(e.target.value)}
                    >
                        <option value="Mines">Mines</option>
                        <option value="Keno">Keno</option>
                        <option value="Limbo">Limbo</option>
                        <option value="Dice">Dice</option>
                    </select>
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">Client Seed</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={clientSeed}
                        onChange={(e) => setClientSeed(e.target.value)}
                        placeholder="Enter client seed"
                    />
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">Server Seed</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={serverSeed}
                        onChange={(e) => setServerSeed(e.target.value)}
                        placeholder="Enter server seed"
                    />
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">Nonce</label>
                <div className="nonce-controls">
                    <div className="input-wrapper nonce-input">
                        <input
                            type="text"
                            className="input-field"
                            value={nonce}
                            onChange={(e) => setNonce(e.target.value)}
                        />
                    </div>
                    <button className="nonce-btn" onClick={() => setNonce(String(Math.max(0, parseInt(nonce) - 1)))}>
                        ▲
                    </button>
                    <button className="nonce-btn" onClick={() => setNonce(String(parseInt(nonce) + 1))}>
                        ▼
                    </button>
                </div>
            </div>

            {gameSpecificFields && gameSpecificFields(game)}

            <button className="verify-btn">
                View Calculation Breakdown
            </button>
        </VerifyContainer>
    );
};
