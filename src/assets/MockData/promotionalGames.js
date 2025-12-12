import { ROUTES } from "../../constants/routes";
import IMAGES from "../images";

// Promotional Games Data
export const PROMOTIONAL_GAMES = [
  {
    id: 1,
    title: "12 Days of Wins",
    subtitle: "Raypto Originals",
    image: IMAGES.MinesCover,
    date: "5:29 AM 12/03/2025",
    category: "casino",
    gameType: "mines",
    route: ROUTES.PROMOTIONS_MINES,
    description: {
      tags: ["Promotion", "Limited Time", "High Rewards"],
      title: "12 DAYS OF WINS",
      paragraphs: [
        "Join our exclusive 12 Days of Wins promotion and experience the thrill of daily rewards!",
        "Play your favorite Raypto Originals games and unlock amazing prizes every day for 12 consecutive days.",
        "Don't miss out on this limited-time opportunity to win big!"
      ]
    }
  },
  {
    id: 2,
    title: "12 Days of Wins",
    subtitle: "Raypto Originals",
    image: IMAGES.DiceCover,
    date: "5:29 AM 12/03/2025",
    category: "casino",
    gameType: "dice",
    route: ROUTES.PROMOTIONS_DICE,
    description: {
      tags: ["Promotion", "Dice Game", "Bonus"],
      title: "DICE PROMOTION",
      paragraphs: [
        "Roll the dice and win incredible bonuses in our special Dice promotion!",
        "Higher multipliers, better odds, and exclusive rewards await you.",
      ]
    }
  },
  {
    id: 3,
    title: "12 Days of Wins",
    subtitle: "Raypto Originals",
    image: IMAGES.KenoCover,
    date: "5:29 AM 12/03/2025",
    category: "casino",
    gameType: "keno",
    route: ROUTES.PROMOTIONS_KENO,
    description: {
      tags: ["Promotion", "Keno", "Jackpot"],
      title: "KENO JACKPOT SPECIAL",
      paragraphs: [
        "Pick your lucky numbers and win massive jackpots in our Keno special event!",
        "Increased payout rates and bonus multipliers for a limited time only.",
      ]
    }
  },
  {
    id: 4,
    title: "12 Days of Wins",
    subtitle: "Raypto Originals",
    image: IMAGES.LimboCover,
    date: "5:29 AM 12/03/2025",
    category: "casino",
    gameType: "limbo",
    route: ROUTES.PROMOTIONS_LIMBO,
    description: {
      tags: ["Promotion", "Limbo", "High Stakes"],
      title: "LIMBO CHALLENGE",
      paragraphs: [
        "How low can you go? Test your limits in our Limbo Challenge promotion!",
        "Compete for the highest multipliers and exclusive rewards.",
      ]
    }
  },
  {
    id: 5,
    title: "12 Days of Wins",
    subtitle: "Raypto Originals",
    image:  IMAGES.TowerCover,
    date: "5:29 AM 12/03/2025",
    category: "community",
    gameType: "tower",
    route: ROUTES.PROMOTIONS_TOWER,
    description: {
      tags: ["Community", "Tournament", "Prizes"],
      title: "COMMUNITY TOURNAMENT",
      paragraphs: [
        "Join the community and compete in our exclusive tournament!",
        "Win amazing prizes and climb the leaderboard.",
      ]
    }
  },
 
];
