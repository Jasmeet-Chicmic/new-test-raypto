// Keno difficulty constants
export const KENO_DIFFICULTY = {
  EASY: 2,
  MEDIUM: 3,
  HARD: 4,
};

// Keno game constants
export const KENO = {
  BOARD_SIZE: 40,
  DRAW_COUNT: 10,
  BASE_MULTIPLIER: 0.05,
  DIFFICULTY_MULTIPLIER: {
    [KENO_DIFFICULTY.EASY]: 0.9,
    [KENO_DIFFICULTY.MEDIUM]: 0.8,
    [KENO_DIFFICULTY.HARD]: 0.7,
  },
};

/**
 * Calculates the reward multiplier for the keno game.
 * @param {number} hitCount - The number of hits.
 * @param {number} difficulty - The difficulty level.
 * @returns {number} The reward multiplier.
 */
export function calculateKenoRewardMultiplier(hitCount, difficulty) {

  return hitCount * KENO.DIFFICULTY_MULTIPLIER[difficulty] * KENO.BASE_MULTIPLIER;
}

// Payout table display configuration
export const PAYOUT_COLUMNS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
export const PAYOUT_ROWS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
