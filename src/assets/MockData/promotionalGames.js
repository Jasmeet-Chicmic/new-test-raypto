import { ROUTES } from "../../constants/routes.constants";
import IMAGES from "../images";

// Promotional Games Data
export const PROMOTIONAL_GAMES = [


  {
    id: 6,
    slug: "hacksaws-holiday-hunt",
    title: "Hacksaw's Holiday Hunt",
    subtitle: "Raypto Originals",
    image: IMAGES.holidayhunt, // TODO: Update this image path manually
    date: "December 23, 2025 - December 29, 2025",
    category: ["all", "casino"],
    gameType: "slots",
    route: `${ROUTES.PROMOTIONS}/hacksaws-holiday-hunt`,
    content: `
      <h2>Hacksaw's Holiday Hunt</h2>
      <p>Find the hidden Candy Cane in the thumbnails of 10 Hacksaw games. Once you spot them, play the games and hit a <strong>Big Win</strong> or <strong>Lucky Win</strong> for your share of $50,000!</p>

      <h2>How To Enter:</h2>
      <ul>
        <li>Place a bet of at least 0.50c USD (or currency equivalent) to qualify for the promotion</li>
        <li>The <strong>Big Wins</strong> prize goes to the largest pay-out on each selected game</li>
        <li>The <strong>Lucky Wins</strong> prize goes to the highest multiplier on each selected game</li>
      </ul>

      <h2>Participating Games</h2>
      <ul>
        <li>10 Hacksaw games featuring a hidden Candy Cane in the thumbnail.</li>
      </ul>

      <h2>Prizes Breakdown</h2>
      <p><strong>'BIGGEST WIN' Prize Per Game:</strong> $2,500 USD</p>
      <p><strong>'LUCKIEST WIN' Prize Per Game:</strong> $2,500 USD</p>

      <h2>Terms and Conditions</h2>
      <ul>
        <li>This promotion runs from December 23rd, 2025 at 05:00 UTC until December 29th, 2025 at 05:00 UTC.</li>
        <li>The minimum bet required to be eligible for this tournament is 50c USD or currency equivalent.</li>
        <li>All bets types are eligible for this promotion. Please note that the multipliers are based on the total bet amount, not your base bet.</li>
        <li>When viewing the site in fiat currency view Crypto values are shown as live converted fiat currency rates. When Players place as a Big Win, the result is locked in with the crypto value at the time. As a result this can display a higher amount than others due to the difference in the value of the bet when it was placed, versus the value of the crypto now.</li>
        <li>If players tie for the highest multiplier on the Lucky Win leader board the prize will be awarded to the player whose bet amount was higher. If their bets amounts were the same, the prize is split.</li>
        <li>To get a Big Win prize, your win must be at least 1x your bet; bets winning less than your stake don't qualify.</li>
        <li>Please note that the leader boards won't always rank bets based on the conditions of this promotion.</li>
        <li>A daily updated leader board can be found here.</li>
        <li>Please allow up to 48 hours for prizes to be paid out. If you believe that you are eligible and do not receive a message with a coupon link, please wait until 72 hours have passed to contact support.</li>
        <li>Winners will be contacted via support within the aforementioned 72 hour pay out period.</li>
        <li>Any players found to be using multiple accounts will not be eligible for prizes.</li>
        <li>To qualify for this promotion, players must ensure their account is not subject to any restrictions at any time during the promotion period. Any qualifying bets made during the promotional period and before notification of exclusion will not be considered towards the promotion.</li>
        <li>Any players with ongoing affiliate benefits will not be eligible for prizes.</li>
        <li>You must have an account not in violation of our Terms of Service.</li>
        <li>Raypto reserves the right to hold void, suspend, cancel, or amend this promotion where it becomes necessary to do so.</li>
        <li>In fiat currency view, crypto values use live exchange rates and may differ from your original bet amount. This may impact your eligibility for promotions.</li>
      </ul>
    `
  },
  {
    id: 7,
    slug: "pragmatics-festive-rush",
    title: "Pragmatic's Festive Rush",
    subtitle: "Raypto Originals",
    image: IMAGES.festiveRush, // TODO: Update this image path manually
    date: "December 8, 2025 - December 29, 2025",
    category: ["all", "community"],
    gameType: "live-casino",
    route: `${ROUTES.PROMOTIONS}/pragmatics-festive-rush`,
    content: `
      <h2>Pragmatic's Festive Rush</h2>
      <p>Join in the festive rush with a new promo each week, random prize drops, and a huge $100,000 worth of wins!</p>

      <h2>How To Enter</h2>
      <ul>
        <li>Place a bet of at least $5.00 USD (or currency equivalent) on the participating game/s.</li>
      </ul>

      <h2>Weekly Stages</h2>
      <ul>
        <li><strong>Week 1:</strong> Game Show Multiplier Tournament</li>
        <li><strong>Week 2:</strong> Blackjack Prize Drops</li>
        <li><strong>Week 3:</strong> Roulette Consecutive Wins</li>
        <li><strong>Weeks 1 - 3:</strong> Christmas Prize Drops</li>
      </ul>

      <h2>Prize Breakdown</h2>
      <table style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 20px 0; background: rgba(0,0,0,0.2); border-radius: 8px; overflow: hidden;">
        <thead>
          <tr style="background: rgba(255,255,255,0.05);">
            <th style="text-align: left; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.1);">Event Stage</th>
            <th style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.1);">Prize Pool</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">Game Show Multiplier Tournament</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$20,000 USD</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">Blackjack Prize Drops</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$35,000 USD</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">Roulette Consecutive Wins</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$20,000 USD</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588;">Christmas Prize Drop</td>
            <td style="text-align: right; padding: 15px; color: #97b588;">$25,000 USD</td>
          </tr>
        </tbody>
      </table>

      <h2>Terms & Conditions</h2>
      <ul>
        <li>Pragmatic's Festive Rush promotion runs from 8th December 2025 at 00:01 UTC until 28th December 2025 at 23:59 UTC.</li>
        <li>The Promotion is divided into three weekly stages and a three-week Prize Drop stage:
          <ul>
            <li>Weekly Stages;
              <ul>
                <li>Week 1 - 8th December 2025 at 00:01 UTC until 14th December 2025 at 23:59 UTC.</li>
                <li>Week 2 - 15th December 2025 at 00:01 UTC until 21st December 2025 at 23:59 UTC.</li>
                <li>Week 3 - 22nd December 2025 at 00:01 UTC until 28th December 2025 at 23:59 UTC.</li>
              </ul>
            </li>
            <li>Prize Drop Stage;
              <ul>
                <li>8th December 2025 at 00:01 UTC until 28th December 2025 at 23:59 UTC.</li>
              </ul>
            </li>
          </ul>
        </li>
        <li>The Promotion is available on select Pragmatic Play Live Casino games during the weekly stages.</li>
        <li>In order to be eligible to participate in this Promotion, a player is required to place a real money bet of at least $5.00 USD (or currency equivalent) on the participating game/s.</li>
        <li>The total expected prize pool will be $100,000 USD.</li>
        <li>There is no additional cost to participate in the Promotion. In order to participate in the Promotion, a player must open any of the participating tables/games and join.</li>
        <li>Prizes will be credited in accordance with the T&Cs for each individual stage.</li>
        <li>More information on the promotion can be easily found in the top left hand corner of any participating Pragmatic game.</li>
        <li>All betting strategies which are intended as abuse are forbidden.</li>
        <li>Any players found to be using multiple accounts will not be eligible for prizes.</li>
        <li>Any players with ongoing affiliate benefits will not be eligible for prizes.</li>
        <li>You must have an account not in violation of our Terms of Service.</li>
        <li>Raypto and Pragmatic Play reserves the right to amend, suspend or cancel this promotion at any time.</li>
      </ul>
    `
  },
  {
    id: 8,
    slug: "rayptos-weekly-limbo",
    title: "Raypto's Weekly Limbo",
    subtitle: "Raypto Originals",
    image: IMAGES.weeklygiveaway, // TODO: Update this image path manually
    date: "December 31, 2025",
    category: ["all", "casino"],
    gameType: "casino",
    route: `${ROUTES.PROMOTIONS}/rayptos-weekly-limbo`,
    content: `
      <h2>Raypto's Weekly Limbo</h2>
      <p>Finish off every week on Raypto by entering our random limbo to win a share of $75,000!</p>
      <p>For every $1,000 wagered on our Casino and Sportsbook, you’ll automatically earn 1 ticket in Raypto’s Weekly Limbo. There’s no additional qualifiers so make sure to give yourself the best chance to win by earning as many tickets as you can!</p>
      <p>Winners are announced live on Eddie’s stream at 2pm (GMT) every Saturday with the next limbo underway an hour after the last one ends.</p>
      <p>Start earning tickets now and track your progress by clicking the link below.</p>

      <h2>Prizes Breakdown</h2>
      <p>$75,000.00 - Split between 15 players</p>

      <h2>How to Enter</h2>
      <ul>
        <li>For every $1,000 USD you wager, you will receive 1 ticket.</li>
        <li>Every ticket will correlate to an entry number.</li>
        <li>Your entry numbers can be found by clicking on the $75K Weekly Limbo link under the promotions tab.</li>
        <li>Giveaway will be drawn on live stream at http://kick.com/Eddie during weekly live stream.</li>
        <li>We will use Google's official random number generator live.</li>
      </ul>

      <h2>Terms and Conditions</h2>
      <ul>
        <li>You must have an account in good standing on Raypto.</li>
        <li>Limbo includes both Casino and Sports wager.</li>
        <li>You must have an account not in violation of our Terms of Service.</li>
        <li>Raypto reserves the right to hold void, suspend, cancel, or amend this promotion where it becomes necessary to do so.</li>
        <li>Entries will be declared void if the entrant is found engaging in fraud, misrepresentation, hacking or exploitation.</li>
        <li>Raypto reserves the right to perform additional KYC/AML checks as a condition of receiving prize.</li>
        <li>No Raypto partners or employees are eligible for prizes.</li>
        <li>Please note that wagering done between 2PM GMT and 3PM GMT on Saturdays will not count towards tickets in the limbo, due to the changeover for the new week's limbo during that hour.</li>
        <li>In fiat currency view, crypto values use live exchange rates and may differ from your original bet amount. This may impact your eligibility for promotions.</li>
      </ul>
    `
  },
  {
    id: 9,
    slug: "rayptos-daily-races",
    title: "Raypto's Daily Races",
    subtitle: "Raypto Originals",
    image: IMAGES.stakeraces, // TODO: Update this image path manually
    date: "December 31, 2023 - November 29, 2025",
    category: ["all", "community"],
    gameType: "casino",
    route: `${ROUTES.PROMOTIONS}/rayptos-daily-races`,
    content: `
      <h2>Raypto's Daily Races</h2>
      <p>At Raypto, we’re giving away $100,000 every 24 hours. The question is: are you ready to race to the top?</p>
      <p>Enjoy all of your Raypto favourites across our Casino and Sportsbook and, for every bet you place, you’ll climb our Daily Race Leaderboard. Everyone is eligible so get started and track your progress today!</p>
      <p>As soon as time is up, the top 5,000 racers will earn prizes that are instantly paid out into their account.</p>
      <p>Get racing now and don’t forget: the faster you race, the higher you climb, the bigger the prize.</p>

      <h2>How to Enter</h2>
      <ul>
        <li>Simply wager and play on Raypto! Once you have started wagering, you are immediately entered in the race!</li>
      </ul>
    `
  },
  {
    id: 10,
    slug: "raypto-poker-christmas-series",
    title: "Raypto Poker - Christmas Series",
    subtitle: "Raypto Originals",
    image: IMAGES.christmasseries, // TODO: Update this image path manually
    date: "November 29, 2025 - December 29, 2025",
    category: ["all", "poker"],
    gameType: "poker",
    route: `${ROUTES.PROMOTIONS}/raypto-poker-christmas-series`,
    content: `
      <h2>Raypto Poker - Christmas Series</h2>
      <p>It’s Christmas time and the festivities are in full swing on Raypto Poker! The Raypto Poker Christmas Series is here!</p>
      <p>To participate, simply head to the Raypto Poker lobby, navigate to Tournaments, and select your desired event.</p>

      <h2>$1,000,000 in Freerolls - December 1st - December 14th</h2>
      <ul>
        <li>Freerolls running every day</li>
        <li>$1,000,000 in prizes to be won
          <ul>
            <li>Daily $20,000 Freerolls</li>
            <li>Weekly $100,000 Freerolls</li>
            <li>Bonus free tickets to the Raypto Poker Christmas Series Main Event up for grabs in every Freeroll</li>
          </ul>
        </li>
      </ul>

      <h2>$500,000 GTD Buy-in events - December 15th - December 29th</h2>
      <ul>
        <li>Poker tournaments running every day</li>
        <li>Buy-ins ranging from $1 - $200</li>
        <li>Featuring the $200,000GTD Raypto Poker Christmas Series Main Event which will be held on December 27th
          <ul>
            <li>This is a Phased Tournament, find more information about Phased Tournaments here</li>
          </ul>
        </li>
        <li>Also including the first ever Raypto Poker Mystery Bounty Tournament, find more information about Mystery Bounty Tournaments here</li>
      </ul>

      <h2>Terms & Conditions</h2>
      <ul>
        <li>Level 2 KYC verification is required for entry to Freeroll Poker tournaments</li>
        <li>Further Raypto Poker terms and conditions can be found in the Card Room Rules, Security & Ecology Policy, and Refund Policy</li>
      </ul>
    `
  },
  {
    id: 11,
    slug: "500000-all-in-or-fold-jackpot",
    title: "$500,000 All in or Fold Jackpot",
    subtitle: "Raypto Originals",
    image: IMAGES.foldjackpot, // TODO: Update this image path manually
    date: "October 6, 2025 - December 31, 2026",
    category: ["poker"],
    gameType: "poker",
    route: `${ROUTES.PROMOTIONS}/500000-all-in-or-fold-jackpot`,
    content: `
      <h2>$500,000 All in or Fold Jackpot</h2>
      
      <h2>How To Qualify</h2>
      <p>Simply win with a Straight Flush (or Royal Flush!) on any of our AoF tables to win a share of the $500,000 Jackpot.</p>

      <h2>Winning the Jackpot</h2>
      <ul>
        <li>Hand must go to showdown</li>
        <li>The winner must use both hole cards to make a straight flush</li>
      </ul>

      <h2>Jackpot Payout</h2>
      <p>Each blind level has a separate Jackpot pool. Only the player holding the qualifying hand will receive a Jackpot prize. The distribution is as follows:</p>

      <table style="width: 100%; border-collapse: separate; border-spacing: 0; margin: 20px 0; background: rgba(0,0,0,0.2); border-radius: 8px; overflow: hidden;">
        <thead>
          <tr style="background: rgb(0 0 0 / 8%);">
            <th style="text-align: left; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.1);">Blinds</th>
            <th style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.1);">Distribution of Jackpot</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$0.05/$0.10</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">0.01%</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$0.25/$0.50</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">0.04%</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$0.50/$1.00</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">0.10%</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$1.00/$2.00</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">0.20%</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">$2.50/$5.00</td>
            <td style="text-align: right; padding: 15px; color: #97b588; border-bottom: 1px solid rgba(255,255,255,0.05);">0.50%</td>
          </tr>
          <tr>
            <td style="padding: 15px; color: #97b588;">$5.00/$10.00</td>
            <td style="text-align: right; padding: 15px; color: #97b588;">1.00%</td>
          </tr>
        </tbody>
      </table>

      <h2>Terms & Conditions</h2>
      <ul>
        <li>Only AoF tables featuring the All in or Fold Jackpot icon in the lobby will qualify for the Jackpot.</li>
        <li>The AoF Jackpot is not available for non AoF tables and tournaments</li>
        <li>Prizes are awarded immediately at the end of the hand.</li>
        <li>Please check your transaction history to view previous Jackpot wins.</li>
        <li>Players who leave the table before the AoF Jackpot has been triggered will not receive any payout.</li>
        <li>Jackpot prizes are credited directly to winning player’s wallets.</li>
        <li>A fee is taken from each hand to fund the All in or Fold Jackpot. Fee information can be found in the Card Room Rules.</li>
      </ul>
    `
  },
];
