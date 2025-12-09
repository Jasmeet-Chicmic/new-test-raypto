/* eslint-disable react/jsx-props-no-spreading */
import { Pagination } from 'react-headless-pagination';
import PropTypes from 'prop-types';
import './CustomPagination.css';

/**
 * CustomPagination - A reusable pagination component using react-headless-pagination
 * 
 * @param {Object} props
 * @param {number} props.totalPages - Total number of pages
 * @param {number} props.page - Current page (0-indexed)
 * @param {(page: number) => void} props.handlePageChange - Callback when page changes
 * @param {boolean} [props.pageRefIndicator=false] - Show page reference indicator
 */
function CustomPagination({
    totalPages,
    page,
    handlePageChange,
    pageRefIndicator = false,
    ...args
}) {
    return (
        <div className="custom-pagination-container">
            {pageRefIndicator && (
                <span className="pagination-page-ref">Page: {page + 1}</span>
            )}

            <div className="pagination-controls">
                <Pagination
                    totalPages={totalPages}
                    edgePageCount={1}
                    middlePagesSiblingCount={1}
                    currentPage={page}
                    setCurrentPage={handlePageChange}
                    className="pagination-wrapper"
                    truncableText="..."
                    truncableClassName="pagination-ellipsis"
                    {...args}
                >
                    <Pagination.PrevButton className="pagination-nav-btn pagination-prev-btn">
                        <svg
                            className="pagination-icon"
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                        >
                            <path
                                d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                                clipRule="evenodd"
                                fillRule="evenodd"
                            />
                        </svg>
                    </Pagination.PrevButton>

                    <nav className="pagination-nav">
                        <ul className="pagination-list">
                            <Pagination.PageButton
                                activeClassName="pagination-page-btn pagination-page-active"
                                inactiveClassName="pagination-page-btn pagination-page-inactive"
                            />
                        </ul>
                    </nav>

                    <Pagination.NextButton className="pagination-nav-btn pagination-next-btn">
                        <svg
                            className="pagination-icon"
                            aria-hidden="true"
                            viewBox="0 0 20 20"
                        >
                            <path
                                d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                                clipRule="evenodd"
                                fillRule="evenodd"
                            />
                        </svg>
                    </Pagination.NextButton>
                </Pagination>
            </div>
        </div>
    );
}

CustomPagination.propTypes = {
    totalPages: PropTypes.number.isRequired,
    page: PropTypes.number.isRequired,
    handlePageChange: PropTypes.func.isRequired,
    pageRefIndicator: PropTypes.bool,
};

export default CustomPagination;
