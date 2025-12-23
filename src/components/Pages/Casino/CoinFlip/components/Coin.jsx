import React, {useState, useEffect, useCallback} from "react";
import PropTypes from "prop-types";
import styles from "./Coin.module.css";
import {COIN_SIDE} from "../constants";

/**
 * Coin Component - A single interactive coin with 3D flip animation
 *
 * @param {number} side - Current side showing (COIN_SIDE.HEADS or COIN_SIDE.TAILS)
 * @param {number|null} result - The result after flip (null if not flipped yet)
 * @param {boolean} isFlipping - Whether the coin is currently flipping
 * @param {boolean|null} isWin - Whether this coin is a win (null if no result yet)
 * @param {function} onClick - Callback when coin is clicked (to toggle side)
 * @param {boolean} disabled - Whether the coin is disabled
 * @param {string} size - Size variant: 'small', 'medium', 'large'
 * @param {number|null} label - Optional number label above the coin
 * @param {boolean} showLabel - Whether to show the number label
 */
const Coin = ({
 side = COIN_SIDE.HEADS,
 result = null,
 isFlipping = false,
 isWin = null,
 onClick,
 disabled = false,
 size = "medium",
 label = null,
 showLabel = false,
}) => {
 const [displaySide, setDisplaySide] = useState(side);
 const [animationComplete, setAnimationComplete] = useState(false);

 // Update display side when result comes in after flip
 useEffect(() => {
  if (result !== null && !isFlipping) {
   setDisplaySide(result);
   setAnimationComplete(true);
  } else if (!isFlipping && result === null) {
   setDisplaySide(side);
   setAnimationComplete(false);
  }
 }, [result, isFlipping, side]);

 // Reset animation complete when starting new flip
 useEffect(() => {
  if (isFlipping) {
   setAnimationComplete(false);
  }
 }, [isFlipping]);

 const handleClick = useCallback(() => {
  if (disabled || isFlipping) return;
  if (onClick) {
   onClick();
  }
 }, [disabled, isFlipping, onClick]);

 // Determine result class
 const getResultClass = () => {
  if (isWin === null || isFlipping) return "";
  return isWin ? styles.win : styles.lose;
 };

 const coinClasses = [
  styles.coin,
  styles[size],
  isFlipping ? styles.flipping : "",
  disabled ? styles.disabled : "",
  getResultClass(),
 ]
  .filter(Boolean)
  .join(" ");

 // Heads icon (crown)
 const HeadsIcon = () => (
  <svg className={styles.coinIcon} viewBox="0 0 24 24" fill="currentColor">
   <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 01-1 1H6a1 1 0 01-1-1v-1h14v1z" />
  </svg>
 );

 // Tails icon (diamond/R letter)
 const TailsIcon = () => (
  <svg className={styles.coinIcon} viewBox="0 0 24 24" fill="currentColor">
   <path d="M12 2L2 12l10 10 10-10L12 2zm0 3.5L18.5 12 12 18.5 5.5 12 12 5.5z" />
  </svg>
 );

 return (
  <div className={coinClasses} onClick={handleClick}>
   {showLabel && label !== null && (
    <span className={styles.coinLabel}>{label}</span>
   )}
   <div className={styles.coinInner}>
    {/* Heads face */}
    <div
     className={`${styles.coinFace} ${styles.heads}`}
     style={{
      opacity: displaySide === COIN_SIDE.HEADS ? 1 : 0,
      transform:
       displaySide === COIN_SIDE.HEADS ? "rotateY(0deg)" : "rotateY(180deg)",
      position: "absolute",
     }}
    >
     <HeadsIcon />
    </div>

    {/* Tails face */}
    <div
     className={`${styles.coinFace} ${styles.tails}`}
     style={{
      opacity: displaySide === COIN_SIDE.TAILS ? 1 : 0,
      transform:
       displaySide === COIN_SIDE.TAILS ? "rotateY(0deg)" : "rotateY(180deg)",
      position: "absolute",
     }}
    >
     <TailsIcon />
    </div>
   </div>
  </div>
 );
};

Coin.propTypes = {
 side: PropTypes.oneOf([COIN_SIDE.HEADS, COIN_SIDE.TAILS]),
 result: PropTypes.oneOf([COIN_SIDE.HEADS, COIN_SIDE.TAILS, null]),
 isFlipping: PropTypes.bool,
 isWin: PropTypes.bool,
 onClick: PropTypes.func,
 disabled: PropTypes.bool,
 size: PropTypes.oneOf(["small", "medium", "large"]),
 label: PropTypes.number,
 showLabel: PropTypes.bool,
};

export default Coin;
