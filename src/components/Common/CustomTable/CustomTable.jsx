import { useState, useEffect } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { StyleTableView } from "../../Common/TableView/styles";

export const SortDirections = {
    ASC: "ASC",
    DESC: "DESC",
};

/**
 * CustomTable - A reusable table component with sorting and skeleton loading support
 * Matches the UI/UX of NewTableView
 *
 * @template T - The type of data rows
 * @param {Object} props
 * @param {TableColumn<T>[]} props.columns - Column configuration
 * @param {T[]} props.data - Array of data rows
 * @param {(row: T, index?: number) => string | number} props.rowKey - Function to extract unique key from row
 * @param {string} [props.noDataText='No records found.'] - Text to display when no data
 * @param {boolean} [props.isLoading=false] - Show skeleton loading state
 * @param {(sortkey: string, sortDirection: string) => void} [props.handleSort] - Sort handler callback
 * @param {(row: T, accessor: string) => boolean} [props.checkLoaderCondition] - Condition to show skeleton
 * @param {string} [props.className] - Additional CSS class for the table wrapper
 * @param {boolean} [props.enableScrollAnimation=false] - Enable automatic row scrolling animation
 * @param {number} [props.animationInterval=1000] - Interval in ms for scroll animation
 * @param {(data: T[]) => void} [props.onDataChange] - Callback when data changes due to animation
 * @param {boolean} [props.hideOverlay=false] - Hide the bottom gradient overlay
 */
export default function CustomTable({
    columns,
    data: initialData,
    rowKey,
    handleSort,
    noDataText = "No records found.",
    isLoading = false,
    checkLoaderCondition = () => true,
    className = "",
    enableScrollAnimation = false,
    animationInterval = 1000,
    onDataChange,
    hideOverlay = false,
}) {
    const [sortDirection, setSortDirection] = useState(SortDirections.ASC);
    const [data, setData] = useState(initialData);
    const [animationKey, setAnimationKey] = useState(0);

    // Update internal data when initialData changes
    useEffect(() => {
        setData(initialData);
    }, [initialData]);

    // Scroll animation effect
    useEffect(() => {
        if (!enableScrollAnimation || !data.length) return;

        const intervalId = setInterval(() => {
            setData((prevData) => {
                if (!prevData.length) return prevData;
                const updatedData = [...prevData];
                const lastItem = updatedData.pop();
                updatedData.unshift(lastItem);

                // Notify parent of data change
                if (onDataChange) {
                    onDataChange(updatedData);
                }

                return updatedData;
            });
            setAnimationKey((prevKey) => prevKey + 1);
        }, animationInterval);

        return () => {
            clearInterval(intervalId);
        };
    }, [enableScrollAnimation, animationInterval, data.length, onDataChange]);

    const handleSortChange = (sortKey) => {
        handleSort?.(
            sortKey,
            sortDirection === SortDirections.ASC
                ? SortDirections.DESC
                : SortDirections.ASC
        );
        setSortDirection((prev) =>
            prev === SortDirections.ASC ? SortDirections.DESC : SortDirections.ASC
        );
    };

    function isRenderable(value) {
        return (
            typeof value === "string" ||
            typeof value === "number" ||
            typeof value === "boolean" ||
            value === null ||
            value === undefined
        );
    }

    function renderCellValue(row, col) {
        if (col.showSkeleton && checkLoaderCondition(row, String(col.accessor))) {
            return <Skeleton />;
        }
        if (col.render) {
            return col.render(row);
        }

        if (typeof col.accessor === "function") {
            return col.accessor(row);
        }

        const value = row[col.accessor];

        return isRenderable(value) ? value : "-";
    }

    // Show just the text when no data and not loading
    if (!isLoading && data.length === 0) {
        return (
            <div className="leaderboard-lists">
                <div className={`leaderboard-in ${hideOverlay ? "no-overlay" : ""}`}>
                    <div
                        className="no-text-outer"
                        style={{ textAlign: "center", padding: "20px" }}
                    >
                        <h5 className="no-text text-[#97B588]">{noDataText}</h5>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="leaderboard-lists">
            <div className={`leaderboard-in ${hideOverlay ? "no-overlay" : ""}`}>
                <StyleTableView
                    className={`table-leader ${className}`}
                    enableAnimation={enableScrollAnimation}
                >
                    <table>
                        <thead>
                            <tr>
                                {columns.map((col, index) => (
                                    <th
                                        key={typeof col.header === "string" ? col.header : `col-${index}`}
                                        className={`${col.className || ""} ${col?.sortable ? "pointer" : ""}`}
                                        style={{ userSelect: "none" }}
                                        onClick={() =>
                                            col?.sortable
                                                ? handleSortChange(col?.sortKey || col.accessor)
                                                : undefined
                                        }
                                    >
                                        <div>{col.header}</div>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        {isLoading ? (
                            <tbody>
                                {Array.from({ length: 5 }).map((_, rowIndex) => (
                                    <tr key={`skeleton-${rowIndex}`}>
                                        {columns.map((col, colIndex) => (
                                            <td
                                                key={`skeleton-${rowIndex}-${colIndex}`}
                                                className={col.tdClassName || col.className || ""}
                                            >
                                                <div className="tablecol-value">
                                                    <Skeleton />
                                                </div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        ) : (
                            <tbody>
                                {data.map((row, rowIndex) => (
                                    <tr
                                        key={
                                            enableScrollAnimation
                                                ? `${animationKey}-${rowIndex}`
                                                : rowKey(row, rowIndex)
                                        }
                                    >
                                        {columns.map((col, colIndex) => (
                                            <td
                                                key={`${rowIndex}-${String(col.accessor)}-${colIndex}`}
                                                className={col.tdClassName || col.className || ""}
                                            >
                                                <div className="tablecol-value">{renderCellValue(row, col)}</div>
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        )}
                    </table>
                </StyleTableView>
            </div>
        </div>
    );
}

/**
 * @typedef {Object} TableColumn
 * @template T
 * @property {React.ReactNode} header - Column header content
 * @property {keyof T | ((row: T) => React.ReactNode)} accessor - Data accessor (key or function)
 * @property {string} [className] - CSS class for th elements
 * @property {string} [tdClassName] - CSS class for td elements (overrides className for td)
 * @property {(row: T) => React.ReactNode} [render] - Custom render function
 * @property {boolean} [sortable] - Enable sorting for this column
 * @property {keyof T} [sortKey] - Sort key (if different from accessor)
 * @property {boolean} [showSkeleton] - Show skeleton loader
 */
