import {useRef, useCallback} from "react";

const DEFAULT_DEBOUNCE_DELAY = 300;

/**
 * Custom hook to debounce click handlers.
 * Prevents multiple rapid clicks by ignoring clicks within the debounce delay period.
 *
 * @param {Function} callback - The click handler function
 * @param {number} delay - Debounce delay in milliseconds (default: 500ms)
 * @returns {Function} - Debounced click handler
 */
const useDebounceClick = (callback, delay = DEFAULT_DEBOUNCE_DELAY) => {
 const lastClickTimeRef = useRef(0);

 const debouncedCallback = useCallback(
  (e) => {
   const now = Date.now();
   if (now - lastClickTimeRef.current < delay) {
    // Ignore click if within debounce period
    return;
   }
   lastClickTimeRef.current = now;

   if (callback) {
    callback(e);
   }
  },
  [callback, delay]
 );

 return debouncedCallback;
};

export default useDebounceClick;
