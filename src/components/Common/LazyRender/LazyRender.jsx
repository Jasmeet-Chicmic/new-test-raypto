import React from "react";
import useLazyRender from "../../../hooks/useLazyRender";
import PropTypes from "prop-types";

/**
 * Wrapper component that lazy-renders its children only when they scroll into view.
 * Uses Intersection Observer for optimal performance.
 *
 * @param {React.ReactNode} children - Content to render when visible
 * @param {React.ReactNode} fallback - Optional placeholder to show before content loads
 * @param {string} rootMargin - How early to trigger (default: 200px before entering viewport)
 * @param {string} minHeight - Minimum height to reserve for the placeholder
 * @param {string} className - Optional CSS class for the wrapper
 */
const LazyRender = ({
    children,
    fallback = null,
    rootMargin = "200px",
    minHeight = "200px",
    className = "",
}) => {
    const [ref, isVisible] = useLazyRender(rootMargin);
    return (
        <div
            ref={ref}
            className={className}
            style={{ minHeight: isVisible ? "auto" : minHeight }}
        >
            {isVisible ? children : fallback}
        </div>
    );
};

LazyRender.propTypes = {
 children: PropTypes.node.isRequired,
 fallback: PropTypes.node,
 rootMargin: PropTypes.string,
 minHeight: PropTypes.string,
 className: PropTypes.string,
};

export default LazyRender;
