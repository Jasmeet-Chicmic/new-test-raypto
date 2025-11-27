import { useEffect } from "react";

/**
 * Hook that checks clicks outside of the passed ref
 * @param {Object} ref - React ref object
 * @param {Function} onClick - Callback function to execute when clicking outside
 */
export function useClickOutside(ref, onClick) {
  useEffect(() => {
    /**
     * Handles click events outside of the wrapped element
     */
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        event.stopPropagation();
        onClick();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClick, ref]);
}
