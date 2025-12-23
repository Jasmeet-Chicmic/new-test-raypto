import React, { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Betslip from "../../Pages/Sports/Common/Betslip/Betslip";
import SportsHeader from "../../Pages/Sports/SportsHeader/SportsHeader";
import PageFooter from "../Footer/PageFooter";
import MobileNavBar from "../header/MobileNavBar/MobileNavBar";
import { StyledPageLayout } from "./styles";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import {
  setChatBoxOpen,
  setChatBoxCollapsed,
  setMobileScreen,
  setTabletScreen,
  setSidebarOpen,
  setPrevSidebarOpen,
  setPrevChatBoxOpen,
  setSelectedOption,
} from "../../../store/slices/uiSlice";

const PageLayout = ({ children }) => {
  const dispatch = useAppDispatch();
  const {
    isSidebarOpen,
    isChatBoxOpen,
    isChatBoxCollapsed,
    prevSidebarOpen,
    prevChatBoxOpen,
    isTabletScreen,
  } = useAppSelector((state) => state.ui);
  const location = useLocation();

  const isOnSportsPage =
    (location.pathname.includes("/sports") ||
      location.pathname.includes("/my-bets")) &&
    !location.pathname.includes("/nft");

  const handleWindowResize = useCallback(() => {
    dispatch(setMobileScreen(window.innerWidth < 576));
    dispatch(setTabletScreen(window.innerWidth < 1024));
  }, [dispatch]);

  useEffect(() => {
    // Call handleWindowResize when the component mounts to set isTabletScreen initially
    handleWindowResize();

    // if (!isTabletScreen) {
    //   dispatch(setSidebarOpen(true));
    // }

    dispatch(setSelectedOption(location.pathname));

    // Attach the event listener when the component mounts
    window.addEventListener("resize", handleWindowResize);

    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("resize", handleWindowResize);
    };
  }, [dispatch, handleWindowResize, isTabletScreen, location.pathname]);

  // Open the sidebar and chatbox only if their previous state was set on true
  useEffect(() => {
    if (isTabletScreen) {
      if (isSidebarOpen) dispatch(setPrevSidebarOpen(true));
      if (isChatBoxOpen) dispatch(setPrevChatBoxOpen(true));
      dispatch(setChatBoxOpen(false));
      dispatch(setSidebarOpen(false));
    } else {
      if (prevChatBoxOpen) {
        dispatch(setChatBoxOpen(true));
        dispatch(setPrevChatBoxOpen(false));
      }
      if (prevSidebarOpen) {
        dispatch(setSidebarOpen(true));
        dispatch(setPrevSidebarOpen(false));
      }
    }
  }, [
    // dispatch,
    isTabletScreen,
    // isSidebarOpen,
    // isChatBoxOpen,
    // prevChatBoxOpen,
    // prevSidebarOpen,
  ]);

  return (
    <StyledPageLayout
      isSidebarOpen={isSidebarOpen}
      isChatBoxOpen={isChatBoxOpen}
      isChatBoxCollapsed={isChatBoxCollapsed}
      className="page-layout"
    >
      {/* {isOnSportsPage ? <SportsHeader /> : null} */}
      <>{children}</>

      {/* {isOnSportsPage ? <Betslip /> : null} */}
      {!isOnSportsPage && <PageFooter />}
      {isTabletScreen && <MobileNavBar />}
    </StyledPageLayout>
  );
};

export default PageLayout;
