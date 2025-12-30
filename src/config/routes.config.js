/**
 * Routes Configuration
 *
 * Defines all application routes with their components and metadata.
 * Routes are split into PUBLIC_ROUTES (no auth) and PRIVATE_ROUTES (auth required).
 */

import {lazy} from "react";
import {ROUTE_CONSTANTS} from "../constants/routes.constants";

// ============================================================
// LAZY LOADED PAGE COMPONENTS
// ============================================================

// Casino Pages
const Casino = lazy(() => import("../components/Pages/Casino/Casino"));
const MinesGame = lazy(() => import("../components/Pages/Casino/MinesGame"));
const KenoGame = lazy(() => import("../components/Pages/Casino/Keno/KenoGame"));
const Dice = lazy(() => import("../components/Pages/Casino/Dice"));
const Limbo = lazy(() => import("../components/Pages/Casino/Limbo"));
const Tower = lazy(() => import("../components/Pages/Casino/Tower/Tower"));
const CoinFlip = lazy(() => import("../components/Pages/Casino/CoinFlip"));
const AKOriginals = lazy(() =>
 import("../components/Pages/Casino/AKOriginals")
);
const GameShows = lazy(() => import("../components/Pages/Casino/GameShows"));
const LiveCasino = lazy(() => import("../components/Pages/Casino/LiveCasino"));
const Rollercoaster = lazy(() =>
 import("../components/Pages/Casino/Rollercoaster")
);
const Roulette = lazy(() => import("../components/Pages/Casino/Roulette"));
const Slots = lazy(() => import("../components/Pages/Casino/Slots"));
const WithChallenges = lazy(() =>
 import("../components/Pages/Casino/WithChallenges")
);
const CryptoPortfolio = lazy(() =>
 import("../components/Pages/Casino/CryptoPortfolio")
);
const Clans = lazy(() => import("../components/Pages/Casino/Clans"));

// NFT Pages
// const NFTMainPage = lazy(() => import("../components/Pages/NFT/NFTMainPage"));
// const Marketplace = lazy(() => import("../components/Pages/NFT/Marketplace"));
// const MyNFTs = lazy(() => import("../components/Pages/NFT/MyNfts"));
// const NFTLoans = lazy(() => import("../components/Pages/NFT/NFTLoans"));
// const NFTLootboxes = lazy(() => import("../components/Pages/NFT/NFTLootboxes"));
// const NFTMyLootboxes = lazy(() => import("../components/Pages/NFT/NFTMyLootboxes"));
// const NFTMyLoans = lazy(() => import("../components/Pages/NFT/NFTMyLoans"));
// const NFTMyPurchases = lazy(() => import("../components/Pages/NFT/NFTMyPurchases"));
// const NFTMySales = lazy(() => import("../components/Pages/NFT/NFTMySales"));
// const NFTBox = lazy(() => import("../components/Pages/NFT/NFTBox"));
// const NFTExternal = lazy(() => import("../components/Pages/NFT/NFTExternal"));
// const NFTDetails = lazy(() => import("../components/Common/NFTDetails/NFTDetails"));
// const ManageRollbots = lazy(() => import("../components/Pages/NFT/ManageRollbots"));
// const ManageSportsbots = lazy(() => import("../components/Pages/NFT/ManageSportsbots"));
// const AKBots = lazy(() => import("../components/Pages/NFT/AkBots"));

// Sports Pages
// const Sports = lazy(() => import("../components/Pages/Sports/Sports"));

// My Bets Page
const MyBetsPage = lazy(() => import("../components/Pages/MyBets/MyBetsPage"));

// Account Pages
const Profile = lazy(() =>
 import("../components/home/Account/Profile/Profile")
);
const BalancesPage = lazy(() =>
 import("../components/home/Account/Balances/Balances")
);
const Deposits = lazy(() =>
 import("../components/home/Account/Deposits/Deposits")
);
const Withdrawals = lazy(() =>
 import("../components/home/Account/Withdrawals/Withdrawals")
);
const Referrals = lazy(() =>
 import("../components/home/Account/Referrals/Referrals")
);
const Settings = lazy(() =>
 import("../components/home/Account/Settings/Settings")
);

// Other Pages
// const AKLottery = lazy(() => import("../components/Pages/Other/AKLottery"));
// const Jackpot = lazy(() => import("../components/Pages/Other/Jackpot"));
// const Race25K = lazy(() => import("../components/Pages/Other/Race25k"));
// const Streams = lazy(() => import("../components/Pages/Other/Streams"));

// Promotion Pages
const Promotions = lazy(() =>
 import("../components/Pages/Promotions/Promotions")
);
const MinesPromotion = lazy(() =>
 import("../components/Pages/Promotions/MinesPromotion")
);
const DicePromotion = lazy(() =>
 import("../components/Pages/Promotions/DicePromotion")
);
const KenoPromotion = lazy(() =>
 import("../components/Pages/Promotions/KenoPromotion")
);
const LimboPromotion = lazy(() =>
 import("../components/Pages/Promotions/LimboPromotion")
);
const TowerPromotion = lazy(() =>
 import("../components/Pages/Promotions/TowerPromotion")
);
const PromotionDetail = lazy(() =>
 import("../components/Pages/Promotions/PromotionDetail")
);

// Responsible Gambling Page
const ResponsibleGambling = lazy(() =>
 import("../components/Pages/ResponsibleGambling/ResponsibleGambling")
);

// Blog Pages
const Blog = lazy(() => import("../components/Pages/Blog/Blog"));
const BlogDetail = lazy(() => import("../components/Pages/Blog/BlogDetail"));

// Email Verification Page
const VerifyEmail = lazy(() =>
 import("../components/Pages/VerifyEmail/VerifyEmail")
);

// Home AppBar
const HomeAppBar = lazy(() => import("../components/home/header/AppBar"));

// ============================================================
// LAYOUT TYPES
// ============================================================

/**
 * Layout types for routes:
 * - 'content': Standard content layout with casino navigation option
 * - 'sports': Sports content layout
 * - 'account': Account page layout (protected)
 * - 'simple': Simple content layout without casino navigation
 * - 'bets': My bets layout
 */
export const LAYOUT_TYPES = {
 CONTENT: "content",
 SPORTS: "sports",
 ACCOUNT: "account",
 SIMPLE: "simple",
 BETS: "bets",
};

// ============================================================
// PUBLIC ROUTES (No authentication required)
// ============================================================

export const PUBLIC_ROUTES = [
 // Home
 {
  path: ROUTE_CONSTANTS.HOME,
  component: HomeAppBar,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },

 // Casino Main Routes
 {
  path: ROUTE_CONSTANTS.CASINO,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.RAYPTO_ORIGINALS,
  component: AKOriginals,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.BLACKJACK,
  component: AKOriginals,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.BONUS_BATTLES,
  component: AKOriginals,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CHALLENGES,
  component: AKOriginals,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.GAME_SHOWS,
  component: GameShows,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.LIVE_CASINO,
  component: LiveCasino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.ROLLERCOASTER,
  component: Rollercoaster,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.ROULETTE,
  component: Roulette,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.SLOTS,
  component: Slots,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.WITH_CHALLENGES,
  component: WithChallenges,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.WITH_SIDEBETS,
  component: AKOriginals,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CRYPTO_PORTFOLIO,
  component: CryptoPortfolio,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CLANS,
  component: Clans,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },

 // Casino Games
 {
  path: ROUTE_CONSTANTS.MINES,
  component: MinesGame,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.KENO,
  component: KenoGame,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.DICE,
  component: Dice,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.LIMBO,
  component: Limbo,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.TOWER,
  component: Tower,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.COIN_FLIP,
  component: CoinFlip,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },

 // Alternate Casino Routes
 {
  path: ROUTE_CONSTANTS.CASINO1,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO2,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO3,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO4,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO5,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO6,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO8,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO9,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO10,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO11,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO12,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO13,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO14,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO15,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO16,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO17,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },
 {
  path: ROUTE_CONSTANTS.CASINO18,
  component: Casino,
  layout: LAYOUT_TYPES.CONTENT,
  showCasinoNav: true,
 },

 // NFT Routes
 // { path: ROUTE_CONSTANTS.NFT, component: NFTMainPage, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },
 // { path: ROUTE_CONSTANTS.NFT_LOBBY, component: AKBots, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },
 // { path: ROUTE_CONSTANTS.NFT_LOANS, component: NFTLoans, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },
 // { path: ROUTE_CONSTANTS.NFT_DETAILS_ID, component: NFTDetails, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },

 // Sports Layout NFT Routes
 // { path: ROUTE_CONSTANTS.SPORTS, component: Sports, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_MARKETPLACE, component: Marketplace, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_MARKETPLACE_MY_SALES, component: NFTMySales, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_MARKETPLACE_MY_PURCHASES, component: NFTMyPurchases, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_MARKETPLACE_BOX, component: NFTBox, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_PORTFOLIO, component: MyNFTs, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_MY_LOANS, component: NFTMyLoans, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_EXTERNAL, component: NFTExternal, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_LOOTBOXES_PLAY, component: NFTLootboxes, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_LOOTBOXES_MANAGE, component: NFTMyLootboxes, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_DETAILS, component: NFTDetails, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_ROLLBOT, component: ManageRollbots, layout: LAYOUT_TYPES.SPORTS },
 // { path: ROUTE_CONSTANTS.NFT_SPORTSBOTS, component: ManageSportsbots, layout: LAYOUT_TYPES.SPORTS },

 // My Bets
 {
  path: ROUTE_CONSTANTS.MY_BETS,
  component: MyBetsPage,
  layout: LAYOUT_TYPES.BETS,
 },

 // Other Routes
 // { path: ROUTE_CONSTANTS.LOTTERY, component: AKLottery, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },
 // { path: ROUTE_CONSTANTS.JACKPOT, component: Jackpot, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },
 // { path: ROUTE_CONSTANTS.STREAMS, component: Streams, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },
 // { path: ROUTE_CONSTANTS.RACE_25K, component: Race25K, layout: LAYOUT_TYPES.CONTENT, showCasinoNav: true },

 // Promotions Routes
 {
  path: ROUTE_CONSTANTS.PROMOTIONS,
  component: Promotions,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.PROMOTIONS_DETAIL,
  component: PromotionDetail,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.PROMOTIONS_MINES,
  component: MinesPromotion,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.PROMOTIONS_DICE,
  component: DicePromotion,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.PROMOTIONS_KENO,
  component: KenoPromotion,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.PROMOTIONS_LIMBO,
  component: LimboPromotion,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.PROMOTIONS_TOWER,
  component: TowerPromotion,
  layout: LAYOUT_TYPES.SIMPLE,
 },

 // Responsible Gambling Routes
 {
  path: ROUTE_CONSTANTS.RESPONSIBLE_GAMBLING,
  component: ResponsibleGambling,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.RESPONSIBLE_GAMBLING_TAB,
  component: ResponsibleGambling,
  layout: LAYOUT_TYPES.SIMPLE,
 },

 // Blog Routes
 {path: ROUTE_CONSTANTS.BLOG, component: Blog, layout: LAYOUT_TYPES.SIMPLE},
 {
  path: ROUTE_CONSTANTS.BLOG_DETAIL,
  component: BlogDetail,
  layout: LAYOUT_TYPES.SIMPLE,
 },

 // Email Verification
];

// ============================================================
// PRIVATE ROUTES (Authentication required)
// ============================================================

export const PRIVATE_ROUTES = [
 {
  path: ROUTE_CONSTANTS.VERIFY_EMAIL,
  component: VerifyEmail,
  layout: LAYOUT_TYPES.SIMPLE,
 },
 {
  path: ROUTE_CONSTANTS.ACCOUNT_PROFILE,
  component: Profile,
  layout: LAYOUT_TYPES.ACCOUNT,
 },
 {
  path: ROUTE_CONSTANTS.ACCOUNT_BALANCES,
  component: BalancesPage,
  layout: LAYOUT_TYPES.ACCOUNT,
 },
 {
  path: ROUTE_CONSTANTS.ACCOUNT_REFERRALS,
  component: Referrals,
  layout: LAYOUT_TYPES.ACCOUNT,
 },
 {
  path: ROUTE_CONSTANTS.ACCOUNT_DEPOSITS,
  component: Deposits,
  layout: LAYOUT_TYPES.ACCOUNT,
 },
 {
  path: ROUTE_CONSTANTS.ACCOUNT_WITHDRAWALS,
  component: Withdrawals,
  layout: LAYOUT_TYPES.ACCOUNT,
 },
 {
  path: ROUTE_CONSTANTS.ACCOUNT_SETTINGS,
  component: Settings,
  layout: LAYOUT_TYPES.ACCOUNT,
 },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/**
 * Get all routes combined
 */
export const getAllRoutes = () => [...PUBLIC_ROUTES, ...PRIVATE_ROUTES];

/**
 * Get routes by layout type
 */
export const getRoutesByLayout = (layoutType) => {
 return getAllRoutes().filter((route) => route.layout === layoutType);
};

/**
 * Get routes that should show casino navigation
 */
export const getCasinoNavRoutes = () => {
 return PUBLIC_ROUTES.filter((route) => route.showCasinoNav);
};
