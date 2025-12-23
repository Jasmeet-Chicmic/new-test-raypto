import React from "react";

const CoinFlipDescription = () => {
 return (
  <div className="game-description">
   <h3 className="text-lg font-semibold mb-4 text-[#7AC753]">
    How to Play Coin Flip
   </h3>

   <div className="space-y-4 text-[#97B588]">
    <div>
     <h4 className="font-semibold text-white mb-2">Manual Mode</h4>
     <ul className="list-disc list-inside space-y-1">
      <li>Select your bet amount and choose Heads or Tails</li>
      <li>Click "Bet" to flip the coin</li>
      <li>If your prediction matches the result, you win 1.5x your bet</li>
      <li>Results are provably fair and can be verified</li>
     </ul>
    </div>

    <div>
     <h4 className="font-semibold text-white mb-2">Auto Mode</h4>
     <ul className="list-disc list-inside space-y-1">
      <li>Select the number of flips (1-20 coins)</li>
      <li>Click on each coin to toggle between Heads and Tails</li>
      <li>Use "Random Pick" to randomize all coin selections</li>
      <li>Start the autobet to flip all coins simultaneously</li>
      <li>Multiplier increases with each correct prediction</li>
      <li>Green coins = correct predictions, Red coins = incorrect</li>
     </ul>
    </div>

    <div>
     <h4 className="font-semibold text-white mb-2">Multipliers</h4>
     <ul className="list-disc list-inside space-y-1">
      <li>1 correct flip: 1.5x</li>
      <li>5 correct flips: ~7.6x</li>
      <li>10 correct flips: ~57.7x</li>
      <li>20 correct flips: ~3,325x</li>
     </ul>
    </div>

    <div className="mt-4 p-3 bg-[rgba(122,199,83,0.1)] rounded-lg">
     <p className="text-sm">
      <span className="text-[#7AC753] font-semibold">Tip:</span> In Auto mode,
      you can use the "Random Pick" button to quickly randomize your
      predictions, or manually click each coin to set your preferred selection.
     </p>
    </div>
   </div>
  </div>
 );
};

export default CoinFlipDescription;
