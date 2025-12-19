import {useEffect, useMemo} from "react";
import {useLocation} from "react-router-dom";
import {useAppSelector, useAppDispatch} from "../store/hooks";
import {setCasinoExpanded} from "../store/slices/uiSlice";
import {CASINO_ROUTES} from "../constants/sidebarConstants";

/**
 * Hook to manage casino sections expansion state (shared via Redux).
 *
 * - Expands automatically on casino routes
 * - Collapses when navigating away
 * - `expandCasino()` only opens, never closes
 */
export const useCasinoSections = () => {
 const location = useLocation();
 const dispatch = useAppDispatch();

 // Get shared state from Redux
 const isCasinoExpanded = useAppSelector((state) => state.ui.isCasinoExpanded);

 // Is current route a casino route?
 const isCasinoRoute = useMemo(
  () => CASINO_ROUTES.includes(location.pathname),
  [location.pathname]
 );

 // Auto-sync with route
 useEffect(() => {
  dispatch(setCasinoExpanded(isCasinoRoute));
 }, [isCasinoRoute, dispatch]);

 // Only opens, never closes
 const expandCasino = () => dispatch(setCasinoExpanded(true));

 return {isCasinoExpanded, isCasinoRoute, expandCasino};
};
