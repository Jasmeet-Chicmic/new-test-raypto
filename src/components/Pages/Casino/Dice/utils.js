export const GamePhase = {
  BET: "bet",
  RUNNING: "running",
  RESULT: "result",
};

export const DICE_LIMITS = {
  MIN_THRESHOLD: 2,
  MAX_THRESHOLD: 98,
};

export const DICE = {
  MIN_NUMBER: 2,
  MAX_NUMBER: 98,
  START: 1,
  LIMIT: 100,
  BASE_MULTIPLIER: 0.05
};

export const clamp = (value, min, max) => {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
};

/**
 * Calculates the multiplier for the dice game.
 * Uses the simple linear formula: (DICE.LIMIT - value + 1) * DICE.BASE_MULTIPLIER
 * @param {number} value - The threshold value (2-98).
 * @param {string} predictedRange - "greater" or "less" (for "less", we invert the calculation).
 * @returns {number} The reward multiplier.
 */
export const calculateMultiplierForDice = (value, predictedRange) => {
  const clampedValue = clamp(value, DICE_LIMITS.MIN_THRESHOLD, DICE_LIMITS.MAX_THRESHOLD);
  
  if (predictedRange === "greater") {
    // For "roll over": multiplier based on how many numbers are above the threshold
    return (DICE.LIMIT - clampedValue + 1) * DICE.BASE_MULTIPLIER;
  } else {
    // For "roll under": multiplier based on how many numbers are below the threshold
    return clampedValue * DICE.BASE_MULTIPLIER;
  }
};

export const rollDiceValue = () => {
  const range = DICE_LIMITS.MAX_THRESHOLD - DICE_LIMITS.MIN_THRESHOLD;
  const value = Math.random() * range + DICE_LIMITS.MIN_THRESHOLD;
  return Math.round(value); // Return whole numbers between 2-98
};

/**
 * Calculate win chance percentage based on roll value and direction
 * Simple linear calculation: winChance = 100 - value
 * @param {number} value - The threshold value (2 - 98)
 * @param {string} direction - "over" or "under"
 * @returns {number} Win chance as a percentage
 * 
 * Examples:
 * - value = 2 → winChance = 98%
 * - value = 50 → winChance = 50%
 * - value = 98 → winChance = 2%
 */
export const calculateWinChance = (value, direction) => {
  const clampedValue = clamp(value, DICE_LIMITS.MIN_THRESHOLD, DICE_LIMITS.MAX_THRESHOLD);
  
  // Simple linear calculation: 100 - value
  // For "over": lower value = higher win chance
  // For "under": higher value = higher win chance
  if (direction === "over") {
    return 100 - clampedValue;
  } else {
    return clampedValue;
  }
};

/**
 * Calculates the reward multiplier for the dice game.
 * @param {number} higherThan - The higher than number (2-98).
 * @returns {number} The reward multiplier.
 * 
 * Example usage:
 * - If higherThan = 50, multiplier = (100 - 50 + 1) * 0.05 = 2.55
 * - If betAmount = 10 and higherThan = 50, profit = 10 * 2.55 = 25.5
 */
export const calculateDiceRewardMultiplier = (higherThan) => {
  return (DICE.LIMIT - higherThan + 1) * DICE.BASE_MULTIPLIER;
};

/**
 * Calculates the profit on win based on bet amount and reward multiplier
 * @param {number} betAmount - The bet amount
 * @param {number} higherThan - The higher than number for multiplier calculation
 * @returns {number} The profit amount on win
 */
export const calculateProfitOnWin = (betAmount, higherThan) => {
  const multiplier = calculateDiceRewardMultiplier(higherThan);
  return (betAmount * multiplier).toFixed(2);
};

/**
 * Calculates the total reward amount (bet + profit) when player wins
 * @param {number} betAmount - The bet amount
 * @param {number} higherThan - The higher than number for multiplier calculation
 * @returns {number} The total reward amount (original bet + profit)
 */
export const calculateTotalReward = (betAmount, higherThan) => {
  const profit = calculateProfitOnWin(betAmount, higherThan);
  return betAmount + profit; // Return original bet + profit
};

