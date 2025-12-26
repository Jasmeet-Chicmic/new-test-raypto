import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Suspense, lazy } from "react";

// Layout components 
import ScrollToTop from "./components/Common/ScrollToTop";
import ProtectedRoute from "./components/Router/ProtectedRoute";
import AccountPageLayout from "./components/home/Account/AccountPageLayout";
import PageLayout from "./components/home/MainHome/PageLayout";
import {
  ContentLayout,
  SportsContentLayout,
} from "./components/home/MainHome/styles";
import NavBar from "./components/home/header/NavBar/NavBar";
import SideBar from "./components/home/header/SideBar";
import CasinoNavigationLayout from "./components/Pages/Casino/CasinoNavigationLayout";
import PageLoader from "./components/Common/PageLoader/PageLoader";
import Loader from "./components/common/Loader/Loader";
import NetworkStatusModal from "./components/Common/NetworkStatusModal/NetworkStatusModal";

// Providers and utilities
import { useAppSelector } from "./store/hooks";
import { AppKitProvider } from "./providers/AppKitProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { SocketProvider } from "./context/SocketContext";
import { TOAST_CONFIG } from "./constants/constants";

// Route configuration
import { PUBLIC_ROUTES, PRIVATE_ROUTES, LAYOUT_TYPES } from "./config/routes.config";
import { ROUTE_CONSTANTS } from "./constants/routes.constants";

// Background Animation (lazy loaded)
const BackgroundAnimation = lazy(() =>
  import("./components/Common/BackgroundAnimation/BackgroundAnimation")
);

// ============================================================
// LAYOUT WRAPPER - Renders appropriate layout based on route config
// ============================================================

const LayoutWrapper = ({ route, isTabletScreen }) => {
  const Component = route.component;

  const LazyComponent = (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  );

  switch (route.layout) {
    case LAYOUT_TYPES.SPORTS:
      return (
        <SportsContentLayout isTabletScreen={isTabletScreen}>
          {LazyComponent}
        </SportsContentLayout>
      );

    case LAYOUT_TYPES.CONTENT:
      return (
        <ContentLayout isTabletScreen={isTabletScreen}>
          <CasinoNavigationLayout>
            {LazyComponent}
          </CasinoNavigationLayout>
        </ContentLayout>
      );

    case LAYOUT_TYPES.ACCOUNT:
      return (
        <ContentLayout isTabletScreen={isTabletScreen}>
          <ProtectedRoute>
            <AccountPageLayout>
              {LazyComponent}
            </AccountPageLayout>
          </ProtectedRoute>
        </ContentLayout>
      );

    case LAYOUT_TYPES.SIMPLE:
      return (
        <ContentLayout isTabletScreen={isTabletScreen}>
          {LazyComponent}
        </ContentLayout>
      );

    case LAYOUT_TYPES.BETS:
    default:
      return LazyComponent;
  }
};

// ============================================================
// APP COMPONENT
// ============================================================

function App() {
  const { isTabletScreen } = useAppSelector((state) => state.ui);

  // Combine all routes into a single array
  const allRoutes = [...PUBLIC_ROUTES, ...PRIVATE_ROUTES];

  return (
    <BrowserRouter>
      <AppKitProvider>
        <NetworkStatusModal />
        <SocketProvider>
          <Loader />
          <ScrollToTop />
          <SideBar className="main-sidebar" />
          <PageLayout className="main-page-layout">
            <NavBar className="main-navigation-bar" />

            <Suspense fallback={null}>
              <BackgroundAnimation />
            </Suspense>

            {/* Single Routes block - all layout logic in LayoutWrapper */}
            <Routes>
              {allRoutes.map((route) => (
                <Route
                  key={route.path}
                  path={route.path}
                  element={<LayoutWrapper route={route} isTabletScreen={isTabletScreen} />}
                />
              ))}
              {/* Fallback route for unknown paths - redirect to home */}
              <Route path="*" element={<Navigate to={ROUTE_CONSTANTS.HOME} replace />} />
            </Routes>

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
