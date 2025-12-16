import { useState, useRef, useEffect } from "react";

/**
 * Custom hook that uses Intersection Observer to detect when an element is in view.
 * Returns a ref to attach to the element and a boolean indicating visibility.
 * Once the element becomes visible, it stays visible (no re-hiding).
 *
 * @param {string} rootMargin - Margin around the root (viewport). Positive values
 *                              trigger visibility before the element enters the viewport.
 * @returns {[React.RefObject, boolean]} - [ref to attach to element, isVisible boolean]
 */
const useLazyRender = (rootMargin = "200px") => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const currentRef = ref.current;

    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing once visible
        }
      },
      { rootMargin }
    );

    observer.observe(currentRef);

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
      observer.disconnect();
    };
  }, [rootMargin]);

  return [ref, isVisible];
};

export default useLazyRender;
