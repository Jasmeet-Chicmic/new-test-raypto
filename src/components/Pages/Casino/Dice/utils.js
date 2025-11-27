export const GamePhase = {
  BET: "bet",
  RUNNING: "running",
  RESULT: "result",
};

export const DICE_LIMITS = {
  MIN_THRESHOLD: 0.1,
  MAX_THRESHOLD: 99.9,
};

export const clamp = (value, min, max) => {
  if (Number.isNaN(value)) return min;
  return Math.min(Math.max(value, min), max);
};

const MAX_MULTIPLIER = {
  greater: 49,
  less: 960,
};

export const calculateMultiplier = (value, predictedRange) => {
  const maxValue = DICE_LIMITS.MAX_THRESHOLD;
  const minValue = 0;
  const totalPossibleOutcomes = maxValue - minValue + 1;
  const clampedValue = clamp(value, DICE_LIMITS.MIN_THRESHOLD, DICE_LIMITS.MAX_THRESHOLD);

  const probability =
    predictedRange === "greater"
      ? (maxValue - clampedValue) / totalPossibleOutcomes
      : (clampedValue - minValue) / totalPossibleOutcomes;

  const baseMultiplier = 1.01;
  let multiplier = baseMultiplier / Math.max(probability, 0.0001);
  const maxMultiplier = MAX_MULTIPLIER[predictedRange] ?? MAX_MULTIPLIER.less;
  multiplier = clamp(multiplier, 1.01, maxMultiplier);

  return multiplier;
};

export const rollDiceValue = () => {
  const value = Math.random() * DICE_LIMITS.MAX_THRESHOLD;
  return parseFloat(value.toFixed(1));
};

/**
 * Calculate win chance percentage based on roll value and direction
 * @param {number} value - The threshold value (0.1 - 99.9)
 * @param {string} direction - "over" or "under"
 * @returns {number} Win chance as a percentage
 */
export const calculateWinChance = (value, direction) => {
  const maxValue = DICE_LIMITS.MAX_THRESHOLD;
  const minValue = DICE_LIMITS.MIN_THRESHOLD;
  const clampedValue = clamp(value, minValue, maxValue);
  
  // Calculate win chance as percentage
  if (direction === "over") {
    // For "over", win if result > value
    // Range is from value to maxValue
    return ((maxValue - clampedValue) / maxValue) * 100;
  } else {
    // For "under", win if result < value
    // Range is from minValue to value
    return (clampedValue / maxValue) * 100;
  }
};

