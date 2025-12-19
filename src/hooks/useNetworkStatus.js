import {useState, useEffect, useCallback} from "react";

/**
 * Custom hook to detect internet connectivity status.
 * Uses the Navigator.onLine API and online/offline events.
 *
 * @returns {Object} - { isOnline, isOffline }
 */
const useNetworkStatus = () => {
 const [isOnline, setIsOnline] = useState(
  typeof navigator !== "undefined" ? navigator.onLine : true
 );

 const handleOnline = useCallback(() => {
  setIsOnline(true);
 }, []);

 const handleOffline = useCallback(() => {
  setIsOnline(false);
 }, []);

 useEffect(() => {
  // Add event listeners for online/offline events
  window.addEventListener("online", handleOnline);
  window.addEventListener("offline", handleOffline);

  // Check initial status
  setIsOnline(navigator.onLine);

  return () => {
   window.removeEventListener("online", handleOnline);
   window.removeEventListener("offline", handleOffline);
  };
 }, [handleOnline, handleOffline]);

 return {
  isOnline,
  isOffline: !isOnline,
 };
};

export default useNetworkStatus;
