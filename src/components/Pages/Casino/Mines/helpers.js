import { MINE_OBJECT, TOTAL_TILES } from "./constants";

const factorial = (value) => {
  let result = 1;
  for (let i = 2; i <= value; i += 1) {
    result *= i;
  }
  return result;
};

const combination = (n, k) => {
  if (k > n) return 0;
  return factorial(n) / (factorial(k) * factorial(n - k));
};

export const calculateMinesGame = (mines, picks, bet) => {
  const totalSlots = TOTAL_TILES;
  const safeSlots = totalSlots - mines;

  const totalCombinations = combination(totalSlots, picks);
  const safeCombinations = combination(safeSlots, picks);

  let probability = 0;
  if (safeCombinations > 0) {
    probability = 1.00 * (totalCombinations / safeCombinations);
  }
  probability = Math.round(probability * 100) / 100;

  const winAmount = bet * probability;
  const roundedWinAmount = Math.round(winAmount * 1e8) / 1e8;
  const lossAmount = probability > 1 ? 100 / (probability - 1) : 0;
  const roundedLossAmount = Math.round(lossAmount * 100) / 100;
  const chance = probability > 0 ? 99 / probability : 0;
  const roundedChance = Math.round(chance * 1e5) / 1e5;

  return {
    probability,
    roundedLossAmount,
    roundedChance,
    roundedWinAmount,
  };
};

export const generateBombSet = (count) => {
  const bombs = new Set();
  while (bombs.size < Math.min(count, TOTAL_TILES - 1)) {
    bombs.add(Math.floor(Math.random() * TOTAL_TILES));
  }
  return bombs;
};

export const mergeWithBombs = (bombs, areas, options = {}) => {
  const { revealBombs = false, revealAllSafe = false } = options;
  const map = new Map();
  areas.forEach((area) => {
    map.set(area.point, area);
  });

  if (revealBombs) {
    bombs.forEach((point) => {
      if (!map.has(point)) {
        map.set(point, {
          point,
          mine: MINE_OBJECT.BOMB,
          mined: true,
        });
      } else {
        const existing = map.get(point);
        if (existing) {
          map.set(point, {
            ...existing,
            mine: MINE_OBJECT.BOMB,
            mined: true,
          });
        }
      }
    });
  }

  if (revealAllSafe) {
    for (let point = 0; point < TOTAL_TILES; point += 1) {
      if (map.has(point)) continue;
      if (bombs.has(point)) continue;

      map.set(point, {
        point,
        mine: MINE_OBJECT.GEM,
        mined: true,
      });
    }
  }

  return Array.from(map.values()).sort((a, b) => a.point - b.point);
};

