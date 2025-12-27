import React, { useState } from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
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
    const { t } = useTranslation();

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
                    <p><strong>{t("games.fairness.tabs.overviewTab.gameFeatures")}</strong></p>
                    <ul style={{ paddingLeft: "20px", marginTop: "8px" }}>
                        {features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>
                </div>
            )}
            {showLearnMore && (
                <a className="learn-more-btn">
                    {t("games.fairness.tabs.overviewTab.learnMore")}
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
    infoMessage = null
}) => {
    const { t } = useTranslation();
    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
    };

    const displayInfoMessage = infoMessage || t("games.fairness.tabs.seedsTab.infoMessage");

    return (
        <SeedsContainer className="seed-container">
            <div className="input-group">
                <label className="input-label">{t("games.fairness.tabs.seedsTab.activeClientSeed")}</label>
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
                <label className="input-label">{t("games.fairness.tabs.seedsTab.activeServerSeed")}</label>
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
                <label className="input-label">{t("games.fairness.tabs.seedsTab.totalBets")}</label>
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
                    <label className="input-label rotate-text">{t("games.fairness.tabs.seedsTab.rotateSeedPair")}</label>
                    <label className="input-label" style={{ fontSize: '11px', marginTop: '4px' }}>{t("games.fairness.tabs.seedsTab.newClientSeed")}</label>
                    <div className="input-wrapper">
                        <input
                            type="text"
                            className="input-field"
                            value={newClientSeed}
                            readOnly
                        />
                        <button className="change-btn">
                            {t("games.fairness.tabs.seedsTab.change")}
                        </button>
                    </div>
                </div>

                <div className="input-group">
                    <label className="input-label" style={{ fontSize: '11px' }}>{t("games.fairness.tabs.seedsTab.newServerSeedHashed")}</label>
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
                {displayInfoMessage}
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
    infoMessage = null
}) => {
    const { t } = useTranslation();
    const [game, setGame] = useState(defaultGame);
    const [clientSeed, setClientSeed] = useState(initialClientSeed);
    const [serverSeed, setServerSeed] = useState(initialServerSeed);
    const [nonce, setNonce] = useState(initialNonce);

    const displayInfoMessage = infoMessage || t("games.fairness.tabs.verifyTab.infoMessage");

    return (
        <VerifyContainer>
            <p className="info-message">{displayInfoMessage}</p>

            <div className="input-group">
                <label className="input-label">{t("games.fairness.tabs.verifyTab.game")}</label>
                <div className="input-wrapper">
                    <select
                        className="select-field"
                        value={game}
                        onChange={(e) => setGame(e.target.value)}
                    >
                        <option value="Mines">{t("games.mines.title")}</option>
                        <option value="Keno">{t("games.keno.title")}</option>
                        <option value="Limbo">{t("games.limbo.title")}</option>
                        <option value="Dice">{t("games.dice.title")}</option>
                    </select>
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">{t("games.fairness.tabs.verifyTab.clientSeed")}</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={clientSeed}
                        onChange={(e) => setClientSeed(e.target.value)}
                        placeholder={t("games.fairness.tabs.verifyTab.clientSeedPlaceholder")}
                    />
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">{t("games.fairness.tabs.verifyTab.serverSeed")}</label>
                <div className="input-wrapper">
                    <input
                        type="text"
                        className="input-field"
                        value={serverSeed}
                        onChange={(e) => setServerSeed(e.target.value)}
                        placeholder={t("games.fairness.tabs.verifyTab.serverSeedPlaceholder")}
                    />
                </div>
            </div>

            <div className="input-group">
                <label className="input-label">{t("games.fairness.tabs.verifyTab.nonce")}</label>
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
                {t("games.fairness.tabs.verifyTab.verifyBtn")}
            </button>
        </VerifyContainer>
    );
};
