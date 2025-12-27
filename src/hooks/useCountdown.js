import {useState, useEffect, useCallback} from "react";

/**
 * Custom hook for countdown timer
 * @param {string|Date} expireAt - The expiration date/time
 * @param {number} interval - Update interval in ms (default: 1000)
 * @returns {Object} - { hours, minutes, seconds, isExpired, timeRemaining }
 */
const useCountdown = (expireAt, interval = 1000) => {
 const calculateTimeRemaining = useCallback(() => {
  if (!expireAt) return null;

  const now = new Date();
  const expiry = new Date(expireAt);
  const diff = expiry - now;

  if (diff <= 0) {
   return {
    hours: "00",
    minutes: "00",
    seconds: "00",
    isExpired: true,
    totalMs: 0,
   };
  }

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return {
   hours: hours.toString().padStart(2, "0"),
   minutes: minutes.toString().padStart(2, "0"),
   seconds: seconds.toString().padStart(2, "0"),
   isExpired: false,
   totalMs: diff,
  };
 }, [expireAt]);

 const [timeRemaining, setTimeRemaining] = useState(() =>
  calculateTimeRemaining()
 );

 useEffect(() => {
  if (!expireAt) {
   setTimeRemaining(null);
   return;
  }

  // Initial calculation
  setTimeRemaining(calculateTimeRemaining());

  // Set up interval for updates
  const timer = setInterval(() => {
   const remaining = calculateTimeRemaining();
   setTimeRemaining(remaining);

   // Clear interval if expired
   if (remaining?.isExpired) {
    clearInterval(timer);
   }
  }, interval);

  return () => clearInterval(timer);
 }, [expireAt, interval, calculateTimeRemaining]);

 return timeRemaining;
};

export default useCountdown;
