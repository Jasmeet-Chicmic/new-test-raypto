import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styled from "styled-components";
import useIsMobile from "../../../hooks/useIsMobile";
import {
  AmountInput,
  BetNumberInput,
  MineButton,
  MineCustomInput,
  MineModal,
  PrimaryButton,
  ProfitAmount,
  SecondaryButton,
  SwitchTab,
} from "./Mines/components";
import { GAME_STATUS, MINE_OBJECT, TOTAL_TILES } from "./Mines/constants";
import { calculateMinesGame, generateBombSet, mergeWithBombs } from "./Mines/helpers";
import { BombSvg, EthSvg } from "./Mines/svgs";

const MinesWrapper = styled.section`
  width: 100%;
  color: #ffffff;
`;

const MinesGame = () => {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState(0);
  const [mineCount, setMineCount] = useState(3);
  const [betAmount, setBetAmount] = useState(0);
  const [status, setStatus] = useState(GAME_STATUS.READY);
  const [loading, setLoading] = useState(false);
  const [mineAreas, setMineAreas] = useState([]);
  const [autoAreas, setAutoAreas] = useState([]);
  const statusRef = useRef(GAME_STATUS.READY);
  const [resultVisible, setResultVisible] = useState(false);
  const [autoBetCount, setAutoCount] = useState(0);
  const [isInfinity, setInfinity] = useState(false);
  const [stopProfitA, setStopProfitA] = useState(0);
  const [stopLossA, setStopLossA] = useState(0);
  const [onWinP, setOnWinP] = useState(0);
  const [onLossP, setOnLossP] = useState(0);
  const [areaFlag, setAreaFlag] = useState(true);
  const [, setProfitA] = useState(0);
  const [, setLossA] = useState(0);
  const [result, setResult] = useState({ odds: 0, profit: 0 });
  const bombsRef = useRef(null);
  const autoTimerRef = useRef(null);

  const profitAndOdds = useMemo(
    () => calculateMinesGame(mineCount, mineAreas.length, betAmount),
    [mineCount, mineAreas.length, betAmount]
  );

  const isAuto = useMemo(() => activeTab === 1, [activeTab]);
  const disabled = status === GAME_STATUS.LIVE || loading;

  const resetGame = useCallback(() => {
    setResultVisible(false);
    setMineAreas([]);
    setStatus(GAME_STATUS.READY);
    setLoading(false);
    bombsRef.current = null;
  }, []);

  const ensureBetAmount = useCallback(() => {
    if (betAmount <= 0) {
      setAreaFlag(false);
      return false;
    }
    setAreaFlag(true);
    return true;
  }, [betAmount]);

  const createBet = useCallback(() => {
    if (loading || status === GAME_STATUS.LIVE) return;
    if (!ensureBetAmount()) return;
    resetGame();
    bombsRef.current = generateBombSet(mineCount);
    setStatus(GAME_STATUS.LIVE);
    setResultVisible(false);
  }, [ensureBetAmount, loading, mineCount, resetGame, status]);

  const endRoundWithLoss = useCallback((currentAreas) => {
    const bombs = bombsRef.current ?? new Set();
    const revealed = mergeWithBombs(bombs, currentAreas, { revealBombs: true, revealAllSafe: true });
    setMineAreas(revealed);
    setStatus(GAME_STATUS.READY);
    setResult({ odds: 0, profit: 0 });
    setResultVisible(false);
    bombsRef.current = null;
  }, []);

  const endRoundWithWin = useCallback(
    (currentAreas) => {
      const bombs = bombsRef.current ?? new Set();
      const stats = calculateMinesGame(mineCount, currentAreas.length, betAmount);
      setResult({
        odds: stats.probability,
        profit: stats.roundedWinAmount,
      });
      setResultVisible(true);
      const revealed = mergeWithBombs(bombs, currentAreas, { revealBombs: true, revealAllSafe: true });
      setMineAreas(revealed);
      setStatus(GAME_STATUS.READY);
      bombsRef.current = null;
    },
    [betAmount, mineCount]
  );

  const placeBet = useCallback(
    (point) => {
      if (status !== GAME_STATUS.LIVE || loading) return;
      if (mineAreas.find((m) => m.point === point)) return;
      const bombs = bombsRef.current;
      if (!bombs) return;
      const isBomb = bombs.has(point);
      const updated = [
        ...mineAreas,
        {
          point,
          mine: isBomb ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
          mined: true,
        },
      ];
      if (isBomb) {
        endRoundWithLoss(updated);
        return;
      }
      setMineAreas(updated);
      if (updated.length >= TOTAL_TILES - mineCount) {
        endRoundWithWin(updated);
      }
    },
    [endRoundWithLoss, endRoundWithWin, loading, mineAreas, mineCount, status]
  );

  const cashout = useCallback(() => {
    if (status !== GAME_STATUS.LIVE || mineAreas.length === 0) return;
    endRoundWithWin(mineAreas);
  }, [endRoundWithWin, mineAreas, status]);

  const randomBet = useCallback(() => {
    if (status !== GAME_STATUS.LIVE) return;
    const taken = new Set(mineAreas.map((m) => m.point));
    const available = Array.from({ length: TOTAL_TILES }, (_, i) => i).filter(
      (point) => !taken.has(point)
    );
    if (available.length === 0) return;
    const next = available[Math.floor(Math.random() * available.length)];
    placeBet(next);
  }, [mineAreas, placeBet, status]);

  const selectArea = useCallback(
    (point) => {
      if (status === GAME_STATUS.LIVE) return;
      const autoIndex = autoAreas.findIndex((m) => m.point === point);
      if (autoIndex === -1) {
        setAutoAreas((prev) => [...prev, { point, mine: null, mined: false }]);
      } else {
        setAutoAreas((prev) => prev.filter((_, index) => index !== autoIndex));
      }
    },
    [autoAreas, status]
  );

  const handleAmountChange = useCallback(
    (amount) => {
      if (status === GAME_STATUS.READY) {
        setBetAmount(amount);
      }
    },
    [status]
  );

  const handleTabChange = useCallback(
    (value) => {
      if (status === GAME_STATUS.READY) {
        setActiveTab(value);
        resetGame();
      }
    },
    [resetGame, status]
  );

  const handleBetCount = useCallback((value) => {
    if (value >= 0) {
      setAutoCount(value);
      setInfinity(value === 0);
    }
  }, []);

  const stopBet = useCallback(() => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
      autoTimerRef.current = null;
    }
    setLoading(false);
    setStatus(GAME_STATUS.READY);
    setResultVisible(false);
    setMineAreas([]);
  }, []);

  const scheduleNextAutoRound = useCallback((callback) => {
    if (autoTimerRef.current) {
      clearTimeout(autoTimerRef.current);
    }
    autoTimerRef.current = setTimeout(() => {
      setResultVisible(false);
      setMineAreas([]);
      callback();
    }, 1500);
  }, []);

  const runAutoRound = useCallback(() => {
    if (statusRef.current !== GAME_STATUS.LIVE) return;
    if (autoAreas.length === 0) {
      stopBet();
      return;
    }

    const bombs = generateBombSet(mineCount);
    const picks = autoAreas.map((a) => a.point);
    const selections = picks.map((point) => ({
      point,
      mine: bombs.has(point) ? MINE_OBJECT.BOMB : MINE_OBJECT.GEM,
      mined: true,
    }));

    const hitBomb = selections.some((area) => area.mine === MINE_OBJECT.BOMB);
    const merged = mergeWithBombs(
      bombs,
      selections,
      hitBomb ? { revealBombs: true, revealAllSafe: true } : undefined
    );
    setMineAreas(merged);

    if (!hitBomb) {
      const stats = calculateMinesGame(mineCount, picks.length, betAmount);
      setResult({
        odds: stats.probability,
        profit: stats.roundedWinAmount,
      });
      setResultVisible(true);
      if (stopProfitA) {
        setProfitA((prev) => {
          const next = prev + betAmount;
          if (next >= stopProfitA) {
            stopBet();
            return 0;
          }
          return next;
        });
      }
    } else if (stopLossA) {
      setLossA((prev) => {
        const next = prev + betAmount;
        if (next >= stopLossA) {
          stopBet();
          return 0;
        }
        return next;
      });
    }

    let shouldContinue = isInfinity;
    if (!isInfinity) {
      setAutoCount((prev) => {
        if (prev > 0) {
          const next = prev - 1;
          shouldContinue = next > 0;
          return next;
        }
        shouldContinue = false;
        return prev;
      });
    }

    if (shouldContinue && statusRef.current === GAME_STATUS.LIVE) {
      scheduleNextAutoRound(runAutoRound);
    } else {
      stopBet();
    }
  }, [
    autoAreas,
    betAmount,
    isInfinity,
    mineCount,
    scheduleNextAutoRound,
    stopBet,
    stopLossA,
    stopProfitA,
  ]);

  const autoBet = useCallback(() => {
    if (loading || status === GAME_STATUS.LIVE) return;
    if (!ensureBetAmount()) return;
    if (autoAreas.length === 0) {
      setAreaFlag(false);
      return;
    }
    setAreaFlag(true);
    setLoading(true);
    setStatus(GAME_STATUS.LIVE);
    setResultVisible(false);
    setMineAreas([]);
    runAutoRound();
  }, [autoAreas.length, ensureBetAmount, loading, runAutoRound, status]);

  useEffect(() => {
    statusRef.current = status;
  }, [status]);

  useEffect(
    () => () => {
      if (autoTimerRef.current) {
        clearTimeout(autoTimerRef.current);
      }
    },
    []
  );

  useEffect(() => {
    if (autoAreas.length > 0) {
      setAreaFlag(true);
    }
  }, [autoAreas.length]);

  const renderMineCount = () => (
    <div className="mt-2 flex flex-col">
      <p className={`text-xs ${disabled ? "text-[#879097]" : "text-white"}`}>Mines</p>
      <div
        className={`flex items-center p-1.5 ${
          disabled ? "bg-[#172c38]" : "bg-[#0f212e]"
        } rounded-full border-[2px] border-[#2f4553] hover:border-[#557086]`}
      >
        <div className="px-4 w-[10px] text-white">{mineCount}</div>
        <input
          type="range"
          min="1"
          max="24"
          disabled={disabled}
          value={mineCount}
          onChange={(event) => setMineCount(Number(event.target.value))}
          className="mx-2 w-full h-2 bg-[#879097] rounded-lg cursor-pointer"
        />
        <div className="px-4 text-white">24</div>
      </div>
    </div>
  );

  const renderMineStatus = () => (
    <div className="mt-2 grid grid-cols-2 gap-4 w-full">
      <div className="flex flex-col">
        <p className={`text-sm w-full ${disabled ? "text-[#879097]" : "text-white"}`}>Mines</p>
        <input
          value={mineCount}
          disabled
          className="bg-[#2f4553] text-white border-[2px] border-[#2f4553] hover:border-[#557086] rounded w-full p-1.5 text-sm"
        />
      </div>
      <div className="flex flex-col">
        <p className={`text-sm w-full ${disabled ? "text-[#879097]" : "text-white"}`}>Safe tiles</p>
        <input
          value={TOTAL_TILES - mineCount - mineAreas.length}
          disabled
          className="bg-[#2f4553] text-white border-[2px] border-[#2f4553] hover:border-[#557086] rounded w-full p-1.5 text-sm"
        />
      </div>
    </div>
  );

  const renderRandomPickBtn = () => (
    <div className="mt-3 w-full">
      <SecondaryButton onClick={randomBet} disabled={status !== GAME_STATUS.LIVE}>
        Pick random tile
      </SecondaryButton>
    </div>
  );

  const renderActionButton = () => {
    const disabledAction =
      betAmount <= 0 || loading || (isAuto && autoAreas.length === 0 && status !== GAME_STATUS.LIVE);
    const label =
      status === GAME_STATUS.LIVE ? (isAuto ? "Stop Autobet" : "CASHOUT") : isAuto ? "Start AutoBet" : "BET";

    const handleClick = () => {
      if (!isAuto) {
        if (status === GAME_STATUS.LIVE) {
          cashout();
        } else {
          createBet();
        }
      } else if (status === GAME_STATUS.LIVE) {
        stopBet();
      } else {
        autoBet();
      }
    };

    return (
      <div className="mt-3 w-full">
        <PrimaryButton disabled={disabledAction} onClick={handleClick}>
          <span className="flex items-center gap-2">
            {label}
            {loading && (
              <span className="h-5 w-5 flex items-center justify-center animate-zoom">
                <BombSvg />
              </span>
            )}
          </span>
        </PrimaryButton>
      </div>
    );
  };

  const renderStopProfitAmount = () => (
    <div className="mt-2">
      <p className={`text-sm ${disabled ? "text-[#879097]" : "text-white"}`}>Stop on Profit</p>
      <div
        className={`flex w-full items-center border-[2px] border-[#2f4553] hover:border-[#557086] ${
          disabled ? "bg-[#172c38]" : "bg-[#0f212e]"
        } rounded-full p-1.5`}
      >
        <input
          disabled={disabled}
          type="number"
          min={0}
          value={stopProfitA}
          onChange={(event) => setStopProfitA(Number(event.target.value))}
          className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-[90%] text-sm focus:outline-none`}
        />
        <div className="w-5">
          <EthSvg />
        </div>
      </div>
    </div>
  );

  const renderStopLossAmount = () => (
    <div className="mt-2">
      <p className={`text-sm ${disabled ? "text-[#879097]" : "text-white"}`}>Stop on Loss</p>
      <div
        className={`flex w-full items-center border-[2px] border-[#2f4553] hover:border-[#557086] ${
          disabled ? "bg-[#172c38]" : "bg-[#0f212e]"
        } rounded-full p-1.5`}
      >
        <input
          disabled={disabled}
          type="number"
          min={0}
          value={stopLossA}
          onChange={(event) => setStopLossA(Number(event.target.value))}
          className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-[90%] text-sm focus:outline-none`}
        />
        <div className="w-5">
          <EthSvg />
        </div>
      </div>
    </div>
  );

  const renderManualControls = () => (
    <div className="flex flex-col">
      {/* <SwitchTab onChange={handleTabChange} active={activeTab} disabled={disabled} /> */}
      <AmountInput value={betAmount} onChange={handleAmountChange} disabled={disabled} />
      {status === GAME_STATUS.READY ? renderMineCount() : renderMineStatus()}
      {status === GAME_STATUS.LIVE && (
        <>
          <ProfitAmount
            disabled={disabled}
            multiplier={profitAndOdds.probability}
            profit={profitAndOdds.roundedWinAmount}
            icon={<EthSvg />}
          />
          {renderRandomPickBtn()}
        </>
      )}
      {renderActionButton()}
    </div>
  );

  const renderAutoControls = () => (
    <div className="flex flex-col">
      {/* <SwitchTab onChange={handleTabChange} active={activeTab} disabled={disabled} /> */}
      <AmountInput value={betAmount} onChange={handleAmountChange} disabled={disabled} />
      {renderMineCount()}
      <BetNumberInput value={autoBetCount} disabled={disabled} onChange={handleBetCount} />
      <MineCustomInput onChange={setOnWinP} value={onWinP} label="On Win" disabled={disabled} />
      <MineCustomInput onChange={setOnLossP} value={onLossP} label="On Loss" disabled={disabled} />
      {renderStopProfitAmount()}
      {renderStopLossAmount()}
      {renderActionButton()}
    </div>
  );

  return (
    <MinesWrapper>
      <div className="flex w-full justify-center">
        <div className={`${isMobile ? "flex flex-col items-center gap-6" : "flex gap-6"} w-full`}>
          <div className="flex items-center w-full">
            <div className={`${isMobile ? "w-11/12" : "w-[500px] xl:w-[630px] p-5"} mx-auto relative`}>
              <div className={`grid grid-cols-5 gap-2.5 p-1.5 ${!areaFlag ? "animate-bounding2" : ""}`}>
                {Array.from({ length: TOTAL_TILES }).map((_, index) => {
                  const mine = mineAreas.find((m) => m.point === index);
                  const auto = isAuto ? autoAreas.some((m) => m.point === index) : false;
                  const handler = isAuto ? selectArea : placeBet;
                  return (
                    <div
                      key={index}
                      className={`overflow-hidden max-h-[126px] ${mineAreas.length === 0 ? "animate-zoomIn" : ""}`}
                    >
                      <MineButton point={index} mine={mine} isAuto={auto} onClick={handler} />
                    </div>
                  );
                })}
              </div>
              <MineModal
                visible={resultVisible}
                data={{
                  odds: result.odds,
                  profit: result.profit,
                  coin: null,
                }}
              />
            </div>
          </div>

          {!isMobile && (
            <aside className="xl:w-[300px] bg-black/20 p-3 flex-shrink-0">
              {isAuto ? renderAutoControls() : renderManualControls()}
            </aside>
          )}

          {isMobile && (
            <div className="w-11/12 bg-black/20 p-3">
              {isAuto ? (
                <>
                  {renderActionButton()}
                  <AmountInput value={betAmount} onChange={handleAmountChange} disabled={disabled} />
                  {renderMineCount()}
                  <BetNumberInput value={autoBetCount} disabled={disabled} onChange={handleBetCount} />
                  <MineCustomInput onChange={setOnWinP} value={onWinP} label="On Win" disabled={disabled} />
                  <MineCustomInput onChange={setOnLossP} value={onLossP} label="On Loss" disabled={disabled} />
                  {renderStopProfitAmount()}
                  {renderStopLossAmount()}
                  {/* <SwitchTab onChange={handleTabChange} active={activeTab} disabled={disabled} /> */}
                </>
              ) : (
                <>
                  <AmountInput value={betAmount} onChange={handleAmountChange} disabled={disabled} />
                  {renderActionButton()}
                  {status === GAME_STATUS.READY ? renderMineCount() : renderMineStatus()}
                  {status === GAME_STATUS.LIVE && (
                    <>
                      <ProfitAmount
                        disabled={disabled}
                        multiplier={profitAndOdds.probability}
                        profit={profitAndOdds.roundedWinAmount}
                        icon={<EthSvg />}
                      />
                      {renderRandomPickBtn()}
                    </>
                  )}
                  {/* <SwitchTab onChange={handleTabChange} active={activeTab} disabled={disabled} /> */}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </MinesWrapper>
  );
};

export default MinesGame;

