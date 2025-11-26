import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { CASINO_NAVIGATION_ROUTES } from "../../constants/routes";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (CASINO_NAVIGATION_ROUTES.includes(pathname)) {
      return;
    }
    // window.scrollTo(0, 0);
  }, [pathname]);

  return null; // This component doesn't render anything in the DOM
};

export default ScrollToTop;
