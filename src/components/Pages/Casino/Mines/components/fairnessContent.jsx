import React, { useState } from "react";
import styled from "styled-components";
import IMAGES from "../../../../../assets/images";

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
    border-radius: 6px;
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
    background: linear-gradient(180deg, #3B9B00 3.17%, #9EF837 100%);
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
    border-radius: 6px;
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
    border-radius: 6px;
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
    font-weight: 600;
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
    border-radius: 6px;
  }
`;

const SeedsTab = () => {
    const [activeClientSeed] = useState("cb28cabe2d9bfd9f");
    const [activeServerSeed] = useState("528cabe2d9bfd9fc528cabe2d9bfd9fc528cabe2d9bfd9fc");
    const [totalBets] = useState("10");
    const [newClientSeed] = useState("MzMzNjApAa");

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
                        <img src={IMAGES.CopyIcon} alt="copy" />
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
                        <img src={IMAGES.CopyIcon} alt="copy" />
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
                            value="528cabe2d9bfd9fc528cabe2d9bfd9fc528cabe2d9bfd9fc"
                            readOnly
                        />
                        <button className="copy-btn" onClick={() => copyToClipboard("528cabe2d9bfd9fc528cabe2d9bfd9fc528cabe2d9bfd9fc")}>
                            <img src={IMAGES.CopyIcon} alt="copy" />
                        </button>
                    </div>
                </div>
            </div>

            {/* <button className="rotate-btn" disabled>
                Change
            </button> */}

            <p className="info-text flex justify-center items-center text-center text-[13px] text-[#97B588]">
                You need to finish the following games before you can rotate your seeed pair: Video Poker
            </p>
        </SeedsContainer>
    );
};

const VerifyTab = () => {
    const [game, setGame] = useState("Mines");
    const [clientSeed, setClientSeed] = useState("");
    const [serverSeed, setServerSeed] = useState("");
    const [nonce, setNonce] = useState("0");

    return (
        <VerifyContainer>
            <p className="info-message">More inputs are required to verify result</p>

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

            {game === "Mines" && (
                <div className="input-group">
                    <label className="input-label">Mines</label>
                    <div className="input-wrapper">
                        <select className="select-field">
                            <option value="3">3</option>
                            <option value="5">5</option>
                            <option value="7">7</option>
                            <option value="10">10</option>
                        </select>
                    </div>
                </div>
            )}

            <button className="verify-btn">
                View Calculation Breakdown
            </button>
        </VerifyContainer>
    );
};

// Example fairness content for Mines game
// This can be passed to GameHeaderBar as fairnessContent prop
export const minesFairnessContent = [
    {
        label: "Overview",
        content: (
            <div>
                <h3>Solving the Trust Issue with Online Gambling</h3>
                <p>
                    Players set their bet amount to play with during a round of Mines
                    (also known as Minesweeper). The bet amount can be anything ranging
                    between 1-24. There are 25 tiles where gems and mines can be distributed.
                </p>
                <p>
                    The gameplay resembles the beloved Minesweeper game, with the placement
                    of mines and gems being random and betting mechanics included for any
                    that choose to play. The Mines game is enjoyed by players on a regular
                    basis. The average monthly bets on Mines (also known as Minesweeper)
                    reaches as high as 53,649,127. The average unique users on Mines each
                    month, eaches as high as 201,479 per month.
                </p>
                <div className="highlight-box">
                    <p>
                        The average monthly bets on Mines are 53,649,127. The average unique
                        users on Mines each month, eaches as high as 201,479 per month.
                    </p>
                </div>
                <a href="#" className="learn-more-btn">
                    Learn More
                </a>
            </div>
        ),
    },
    {
        label: "Seeds",
        content: <SeedsTab />,
    },
    {
        label: "Verify",
        content: <VerifyTab />,
    },
];
