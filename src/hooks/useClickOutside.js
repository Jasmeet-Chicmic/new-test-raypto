import { useEffect } from "react";

/**
 * Hook that checks clicks outside of the passed ref
 * @param {Object} ref - React ref object
 * @param {Function} onClick - Callback function to execute when clicking outside
 * @param {Array} exceptionRefs - Optional array of refs that should NOT trigger outside click
 */
export function useClickOutside(ref, onClick, exceptionRefs = []) {
  useEffect(() => {
    /**
     * Handles click events outside of the wrapped element
     */
    function handleClickOutside(event) {
      // Check if click is inside any exception refs (like toggle buttons)
      const isInsideException = exceptionRefs.some(
        (exceptionRef) => 
          exceptionRef?.current && exceptionRef.current.contains(event.target)
      );

      if (isInsideException) {
        return; // Don't trigger outside click for exception elements
      }

      // Check if click is outside the main ref
      if (ref.current && !ref.current.contains(event.target)) {
        event.stopPropagation();
        onClick();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClick, ref, exceptionRefs]);
}
