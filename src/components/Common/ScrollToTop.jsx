import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { CASINO_NAVIGATION_ROUTES, GAME_ROUTES, ROUTES } from "../../constants/routes.constants";

const ScrollToTop = () => {
  const location = useLocation();
  const { pathname, search } = location;
  const prevPathnameRef = useRef(null);
  const allowedRoutes = [...GAME_ROUTES];
  // useEffect(() => {
  //   // Get the previous pathname
  //   const prevPathname = prevPathnameRef.current;

  //   // Check if we're coming FROM a game route
  //   const isComingFromGameRoute = prevPathname && allowedRoutes.includes(prevPathname);

  //   // Check for scroll query parameter
  //   const searchParams = new URLSearchParams(search);
  //   const hasScrollParam = searchParams.get("scroll") === "true";

  //   // Update the ref with current pathname for next navigation
  //   prevPathnameRef.current = pathname;

  //   // Scroll to top if coming from a game route OR if scroll=true in query params
  //   if (isComingFromGameRoute || hasScrollParam) {
  //     window.scrollTo(0, 0);
  //   }
  // }, [pathname, search]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null; // This component doesn't render anything in the DOM
};

export default ScrollToTop;
