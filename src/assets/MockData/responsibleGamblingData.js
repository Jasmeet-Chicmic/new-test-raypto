import { ROUTES } from "../../constants/routes";

// Responsible Gambling Tabs with route paths
export const RESPONSIBLE_GAMBLING_TABS = [
  { id: "raypto-smart", label: "RAYPTO Smart", path: "/responsible-gambling/raypto-smart" },
  { id: "recognise-signs", label: "Recognise the Signs", path: "/responsible-gambling/recognise-signs" },
  { id: "faq", label: "Responsible Gambling FAQ's", path: "/responsible-gambling/faq" },
  { id: "self-exclusion", label: "Self Exclusion", path: "/responsible-gambling/self-exclusion" },
  { id: "gambling-limits", label: "Gambling Limits", path: "/responsible-gambling/gambling-limits" },
  { id: "deposit-limits", label: "Deposit Limits", path: "/responsible-gambling/deposit-limits" },
  { id: "self-assessment", label: "Self-Assessment", path: "/responsible-gambling/self-assessment" },
  { id: "budget-calculator", label: "Budget Calculator", path: "/responsible-gambling/budget-calculator" },
];

// Default tab ID
export const DEFAULT_TAB_ID = "raypto-smart";

// Tips for Effective Management
export const GAMBLING_TIPS = [
  {
    id: 1,
    icon: "schedule",
    title: "Set Time Limits",
    description:
      "Every week and every month, expect a fresh bonus based on your recent games. The more you play, the higher the bonuses.",
  },
  {
    id: 2,
    icon: "pause",
    title: "Take Regular Breaks",
    description:
      "Every week and every month, expect a fresh bonus based on your recent games. The more you play, the higher the bonuses.",
  },
  {
    id: 3,
    icon: "wallet",
    title: "Set Budget Limits",
    description:
      "Every week and every month, expect a fresh bonus based on your recent games. The more you play, the higher the bonuses.",
  },
  {
    id: 4,
    icon: "history",
    title: "Review Your History",
    description:
      "Every week and every month, expect a fresh bonus based on your recent games. The more you play, the higher the bonuses.",
  },
  {
    id: 5,
    icon: "block",
    title: "Know When to Stop",
    description:
      "Every week and every month, expect a fresh bonus based on your recent games. The more you play, the higher the bonuses.",
  },
  {
    id: 6,
    icon: "support",
    title: "Seek Support",
    description:
      "Every week and every month, expect a fresh bonus based on your recent games. The more you play, the higher the bonuses.",
  },
];

// Content sections for the page
export const RESPONSIBLE_GAMBLING_CONTENT = {
  missionStatement: {
    title: "Mission Statement",
    paragraphs: [
      "Raypto is dedicated to fostering responsible gambling practices to all customers on our platform and within our community. We are committed to ensuring that our customers are educated on our various responsible gambling tools available for use, promote gambling as a form of entertainment and empowering individuals to make informed decisions about their gambling activities.",
    ],
  },
  tipsTitle: "6 Tips For Effective Management Of Your Gambling Activities",
  houseAdvantage: {
    title: "House Advantage/House Edge",
    content:
      "Games have a house edge to ensure a percentage of the total amount wagered is returned to the House, which in this case is Raypto.",
  },
  randomness: {
    title: "Randomness",
    content:
      "All gambling has an element of randomness – there is no way to control the outcome of any casino game or sporting event.",
  },
  independentOutcomes: {
    title: "Independent Outcomes",
    content:
      "Games/Spins are not related. Their outcomes are not dependent on how much, or how long, you've previously played the game for.",
  },
};
