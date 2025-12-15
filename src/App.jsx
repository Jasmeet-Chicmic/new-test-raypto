import { BrowserRouter, Route, Routes, Outlet } from "react-router-dom";
import { lazy, Suspense } from 'react';
//components
import HomeAppBar from "./components/home/header/AppBar";

//reward section models

// deposit section models
import { useAppDispatch, useAppSelector } from "./store/hooks";
import NFTDetails from "./components/Common/NFTDetails/NFTDetails";
import ScrollToTop from "./components/Common/ScrollToTop";
import SupportButton from "./components/Common/SupportButton/SupportButton";
import AKOriginals from "./components/Pages/Casino/AKOriginals";
import Blackjack from "./components/Pages/Casino/Blackjack";
import BonusBattles from "./components/Pages/Casino/BonusBattles";
import Casino from "./components/Pages/Casino/Casino";
import Challenges from "./components/Pages/Casino/Challenges";
import Clans from "./components/Pages/Casino/Clans";
import CryptoPortfolio from "./components/Pages/Casino/CryptoPortfolio";
import GameShows from "./components/Pages/Casino/GameShows";
import LiveCasino from "./components/Pages/Casino/LiveCasino";
import Rollercoaster from "./components/Pages/Casino/Rollercoaster";
import Roulette from "./components/Pages/Casino/Roulette";
import Slots from "./components/Pages/Casino/Slots";
import WithChallenges from "./components/Pages/Casino/WithChallenges";
import WithSidebets from "./components/Pages/Casino/WithSidebets";
import AKBots from "./components/Pages/NFT/AkBots";
import ManageRollbots from "./components/Pages/NFT/ManageRollbots";
import ManageSportsbots from "./components/Pages/NFT/ManageSportsbots";
import Marketplace from "./components/Pages/NFT/Marketplace";
import MyNFTs from "./components/Pages/NFT/MyNfts";
import NFTBox from "./components/Pages/NFT/NFTBox";
import NFTExternal from "./components/Pages/NFT/NFTExternal";
import NFTLoans from "./components/Pages/NFT/NFTLoans";
import NFTLootboxes from "./components/Pages/NFT/NFTLootboxes";
import NFTMainPage from "./components/Pages/NFT/NFTMainPage";
import NFTMyLoans from "./components/Pages/NFT/NFTMyLoans";
import NFTMyLootboxes from "./components/Pages/NFT/NFTMyLootboxes";
import NFTMyPurchases from "./components/Pages/NFT/NFTMyPurchases";
import NFTMySales from "./components/Pages/NFT/NFTMySales";
import AKLottery from "./components/Pages/Other/AKLottery";
import Jackpot from "./components/Pages/Other/Jackpot";
import Race25K from "./components/Pages/Other/Race25k";
import Streams from "./components/Pages/Other/Streams";
import MyBets from "./components/Pages/Sports/MyBets/MyBets";
import Sports from "./components/Pages/Sports/Sports";
import ProtectedRoute from "./components/Router/ProtectedRoute";
import AccountPageLayout from "./components/home/Account/AccountPageLayout";
import BalancesPage from "./components/home/Account/Balances/Balances";
import Deposits from "./components/home/Account/Deposits/Deposits";
import Profile from "./components/home/Account/Profile/Profile";
import Referrals from "./components/home/Account/Referrals/Referrals";
import Settings from "./components/home/Account/Settings/Settings";
import Withdrawals from "./components/home/Account/Withdrawals/Withdrawals";
import PageLayout from "./components/home/MainHome/PageLayout";
import {
  ContentLayout,
  SportsContentLayout,
} from "./components/home/MainHome/styles";
import NavBar from "./components/home/header/NavBar/NavBar";
import SideBar from "./components/home/header/SideBar";
import MinesGame from "./components/Pages/Casino/MinesGame";
import KenoGame from "./components/Pages/Casino/Keno/KenoGame";
import Dice from "./components/Pages/Casino/Dice";
import Limbo from "./components/Pages/Casino/Limbo";
import Tower from "./components/Pages/Casino/Tower/Tower";
import ChatBox from "./components/home/ChatBox/ChatBox";
import { setChatBoxOpen } from "./store/slices/uiSlice";
import CasinoNavigationLayout from "./components/Pages/Casino/CasinoNavigationLayout";
import { CASINO_NAVIGATION_ROUTES, ROUTES } from "./constants/routes";
import Promotions from "./components/Pages/Promotions/Promotions";
import MinesPromotion from "./components/Pages/Promotions/MinesPromotion";
import DicePromotion from "./components/Pages/Promotions/DicePromotion";
import KenoPromotion from "./components/Pages/Promotions/KenoPromotion";
import LimboPromotion from "./components/Pages/Promotions/LimboPromotion";
import TowerPromotion from "./components/Pages/Promotions/TowerPromotion";

import { AppKitProvider } from "./providers/AppKitProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SocketProvider } from "./context/SocketContext";
import { TOAST_CONFIG } from "./constants/constants";
// import BackgroundAnimation from "./components/Common/BackgroundAnimation/BackgroundAnimation";
const BackgroundAnimation = lazy(() => import("./components/Common/BackgroundAnimation/BackgroundAnimation"));

const routesSportsLayout = [
  { path: "/sports", component: Sports },
  { path: "/nft/marketplace", component: Marketplace },
  { path: "/nft/marketplace/my-sales", component: NFTMySales },
  { path: "/nft/marketplace/my-purchases", component: NFTMyPurchases },
  { path: "/nft/marketplace/box", component: NFTBox },
  { path: "/nft/portfolio", component: MyNFTs },
  { path: "/nft/my-loans", component: NFTMyLoans },
  { path: "/nft/external", component: NFTExternal },
  { path: "/nft/lootboxes/play", component: NFTLootboxes },
  { path: "/nft/lootboxes/manage", component: NFTMyLootboxes },
  { path: "/nft/details", component: NFTDetails },
  { path: "/nft/rollbot/:tab", component: ManageRollbots },
  { path: "/nft/sportsbots/:tab", component: ManageSportsbots },
  // Add more routes as needed
];

const routesBets = [{ path: "/my-bets", component: MyBets }];

const CASINO_NAVIGATION_PATHS = new Set(CASINO_NAVIGATION_ROUTES);

const routesContentLayout = [
  { path: "/", component: HomeAppBar },
  { path: "/casino", component: Casino },
  { path: "/games/casino/mines", component: MinesGame },
  { path: "/games/casino/keno", component: KenoGame },
  { path: "/games/casino/dice", component: Dice },
  { path: "/games/casino/limbo", component: Limbo },
  { path: "/games/casino/tower", component: Tower },
  { path: "/raypto-originals", component: AKOriginals },
  { path: "/blackjack", component: AKOriginals /*component: Blackjack*/ },
  { path: "/bonus-battles", component: AKOriginals/*component: BonusBattles*/ },
  { path: "/challenges", component: AKOriginals /*component: Challenges*/ },
  { path: "/game-shows", component: GameShows },
  { path: "/live-casino", component: LiveCasino },
  { path: "/rollercoaster", component: Rollercoaster },
  { path: "/roulette", component: Roulette },
  { path: "/slots", component: Slots },
  { path: "/with-challenges", component: WithChallenges },
  { path: "/with-sidebets", component: AKOriginals /*component: WithSidebets*/ },
  { path: "/crypto-portfolio", component: CryptoPortfolio },
  { path: "/clans", component: Clans },
  { path: "/lottery", component: AKLottery },
  { path: "/jackpot", component: Jackpot },
  { path: "/streams", component: Streams },
  { path: "/25k-race", component: Race25K },
  { path: "/nft", component: NFTMainPage },
  { path: "/nft/lobby/:tab", component: AKBots },
  { path: "/nft/loans", component: NFTLoans },
  { path: "/nft/details/:nftId", component: NFTDetails },
  { path: "/casino1", component: Casino },
  { path: "/casino2", component: Casino },
  { path: "/casino3", component: Casino },
  { path: "/casino4", component: Casino },
  { path: "/casino5", component: Casino },
  { path: "/casino6", component: Casino },
  { path: "/casino8", component: Casino },
  { path: "/casino9", component: Casino },
  { path: "/casino10", component: Casino },
  { path: "/casino11", component: Casino },
  { path: "/casino12", component: Casino },
  { path: "/casino13", component: Casino },
  { path: "/casino14", component: Casino },
  { path: "/casino15", component: Casino },
  { path: "/casino16", component: Casino },
  { path: "/casino17", component: Casino },
  { path: "/casino18", component: Casino },
];

const casinoNavigationRoutes = routesContentLayout
const standardContentRoutes = routesContentLayout.filter(
  (route) => !CASINO_NAVIGATION_PATHS.has(route.path)
);

const routesAccountLayout = [
  { path: "/account/profile", component: Profile },
  { path: "/account/balances", component: BalancesPage },
  { path: "/account/referrals/:tab", component: Referrals },
  { path: "/account/deposits/:tab", component: Deposits },
  { path: "/account/withdrawals/:tab", component: Withdrawals },
  { path: "/account/settings", component: Settings },
];

// Routes that render with only navbar and sidebar (no ContentLayout wrapper)
const routesSimpleLayout = [
  { path: ROUTES.PROMOTIONS, component: Promotions },
  { path: ROUTES.PROMOTIONS_MINES, component: MinesPromotion },
  { path: ROUTES.PROMOTIONS_DICE, component: DicePromotion },
  { path: ROUTES.PROMOTIONS_KENO, component: KenoPromotion },
  { path: ROUTES.PROMOTIONS_LIMBO, component: LimboPromotion },
  { path: ROUTES.PROMOTIONS_TOWER, component: TowerPromotion },
  // Add more routes here that should only have navbar + sidebar
];

const ContentLayoutWrapper = ({ isTabletScreen }) => (
  <ContentLayout isTabletScreen={isTabletScreen}>
    <Outlet />
  </ContentLayout>
);

function App() {
  const dispatch = useAppDispatch();
  const { isTabletScreen, isChatBoxOpen } = useAppSelector((state) => state.ui);

  return (
    <BrowserRouter>
      <AppKitProvider>
        <SocketProvider>
          <ScrollToTop />
          {/* <Suspense fallback={null}>
            <BackgroundAnimation />

          </Suspense> */}
          <SideBar className="main-sidebar" />
          <PageLayout className="main-page-layout">
            <NavBar className="main-navigation-bar" />
            <Routes>
              {routesSportsLayout.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <SportsContentLayout isTabletScreen={isTabletScreen}>
                      <route.component />
                    </SportsContentLayout>
                  }
                />
              ))}
            </Routes>

            <Routes>
              <Route
                element={<ContentLayoutWrapper isTabletScreen={isTabletScreen} />}
              >
                <Route element={<CasinoNavigationLayout />}>
                  {casinoNavigationRoutes.map((route) => (
                    <Route
                      key={route.path}
                      path={route.path}
                      element={<route.component />
                      }
                    />
                  ))}
                </Route>
                {standardContentRoutes.map((route) => (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={<route.component />}
                  />
                ))}
              </Route>
            </Routes>

            <Routes>
              {routesBets.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<route.component />}
                />
              ))}
            </Routes>

            <Routes>
              {routesAccountLayout.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={
                    <ContentLayout isTabletScreen={isTabletScreen}>
                      <ProtectedRoute>
                        <AccountPageLayout>
                          <route.component />
                        </AccountPageLayout>
                      </ProtectedRoute>
                    </ContentLayout>
                  }
                />
              ))}
            </Routes>

            {/* Routes with only navbar and sidebar (no ContentLayout) */}
            <div>
              <Routes>
                {routesSimpleLayout.map((route) => (
                  <Route
                    key={route.path}
                    path={route.path}
                    element={<ContentLayout isTabletScreen={isTabletScreen}><route.component /></ContentLayout>}
                  />
                ))}
              </Routes>
            </div>

            {/* {!isTabletScreen && <SupportButton />} */}
            {/* <ChatBox
            className="chat-box-modal"
          isChatBox={isChatBoxOpen}
          setIsChatBox={(value) => dispatch(setChatBoxOpen(value))}
        /> */}
            <ToastContainer
              position="top-right"
              autoClose={3000}
              hideProgressBar={false}
              newestOnTop={false}
              closeOnClick
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              className="custom-toast"
              theme="dark"
              limit={TOAST_CONFIG.TOAST_LIMIT}
            />
          </PageLayout>
        </SocketProvider>
      </AppKitProvider>
    </BrowserRouter>
  );
}

export default App;
