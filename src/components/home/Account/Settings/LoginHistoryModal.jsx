import React, {useState, useMemo, useEffect} from "react";
import {useTranslation} from "react-i18next";
import {X} from "lucide-react";
import CustomTable from "../../../Common/CustomTable/CustomTable";
import CustomPagination from "../../../Common/CustomPagination";
import DateRangeFilter from "../../../Common/Inputs/DateRangeFilter";
import {useGetLoginHistoryQuery} from "../../../../store/api/userApi";
import "./LoginHistoryModal.css";

const ITEMS_PER_PAGE = 10;

const LoginHistoryModal = ({isOpen, onClose}) => {
 const {t} = useTranslation();
 const [currentPage, setCurrentPage] = useState(0);

 // Filter states
 const [fromDate, setFromDate] = useState("");
 const [toDate, setToDate] = useState("");
 const [sortKey, setSortKey] = useState("createdAt");
 const [sortDirection, setSortDirection] = useState(-1); // -1 = desc, 1 = asc

 // Reset page when filters change
 useEffect(() => {
  setCurrentPage(0);
 }, [fromDate, toDate, sortKey, sortDirection]);

 // Reset filters when modal opens
 useEffect(() => {
  if (isOpen) {
   setCurrentPage(0);
   setFromDate("");
   setToDate("");
   setSortKey("createdAt");
   setSortDirection(-1);
  }
 }, [isOpen]);

 // Memoize query arguments
 const queryArgs = useMemo(
  () => ({
   skip: currentPage * ITEMS_PER_PAGE,
   limit: ITEMS_PER_PAGE,
   sortKey,
   sortDirection,
   fromDate: fromDate || undefined,
   toDate: toDate || undefined,
  }),
  [currentPage, sortKey, sortDirection, fromDate, toDate]
 );

 // Fetch login history from API
 const {data: loginHistoryData, isLoading} = useGetLoginHistoryQuery(
  queryArgs,
  {
   skip: !isOpen,
  }
 );

 const loginHistory = loginHistoryData?.data?.data || [];
 const totalCount = loginHistoryData?.data?.count || 0;
 const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE) || 1;

 const handlePageChange = (page) => {
  setCurrentPage(page);
 };

 // Handle sort from CustomTable
 const handleTableSort = (newSortKey, direction) => {
  setSortKey(newSortKey);
  setSortDirection(direction === "ASC" ? 1 : -1);
 };

 // Format date helper
 const formatDate = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
   year: "numeric",
   month: "short",
   day: "numeric",
   hour: "2-digit",
   minute: "2-digit",
  });
 };



 // Column configuration for CustomTable
 const columns = useMemo(
  () => [
   {
    header: t("account.settings.loginHistory.modal.country"),
    accessor: "country",
    sortable: true,
    sortKey: "country",
    render: (row) => (
     <div className="login-history-country-cell">
      <span className="login-history-country-flag">{row.country}</span>
      {/* <span>{getCountryName(row.country)}</span> */}
     </div>
    ),
   },
   {
    header: t("account.settings.loginHistory.modal.status"),
    accessor: "isActive",
    render: (row) => (
     <span
      className={`login-history-status-badge ${
       row.isActive ? "active" : "inactive"
      }`}
     >
      {row.isActive
       ? t("account.settings.loginHistory.modal.active")
       : t("account.settings.loginHistory.modal.inactive")}
     </span>
    ),
   },
   {
    header: t("account.settings.loginHistory.modal.date"),
    accessor: "createdAt",
    sortable: true,
    sortKey: "createdAt",
    render: (row) => formatDate(row.createdAt),
   },
  ],
  [t]
 );

 // Close on escape key
 useEffect(() => {
  const handleEscape = (e) => {
   if (e.key === "Escape") {
    onClose();
   }
  };
  if (isOpen) {
   document.addEventListener("keydown", handleEscape);
  }
  return () => document.removeEventListener("keydown", handleEscape);
 }, [isOpen, onClose]);

 if (!isOpen) return null;

 return (
  <div className="login-history-modal-overlay" >
   <div
    className="login-history-modal-content"
    onClick={(e) => e.stopPropagation()}
   >
    {/* Header */}
    <div className="login-history-modal-header">
     <h3 className="login-history-modal-title">
      {t("account.settings.loginHistory.title")}
     </h3>
     <button className="login-history-close-btn" onClick={onClose}>
      <X size={20} />
     </button>
    </div>

    {/* Filters */}
    <div className="login-history-filters">
     <DateRangeFilter
      fromDate={fromDate}
      toDate={toDate}
      onFromDateChange={setFromDate}
      onToDateChange={setToDate}
      labels={{
       from: t("account.settings.loginHistory.modal.fromDate"),
       to: t("account.settings.loginHistory.modal.toDate"),
      }}
     />

     {/* Clear Filters */}
     {(fromDate || toDate) && (
      <button
       type="button"
       className="login-history-clear-filters"
       onClick={() => {
        setFromDate("");
        setToDate("");
       }}
      >
       {t("account.settings.loginHistory.modal.clearFilters")}
      </button>
     )}
    </div>

    {/* Table */}
    <div className="login-history-table-container">
     <CustomTable
      columns={columns}
      data={loginHistory}
      rowKey={(row) => row._id || row.id}
      noDataText={t("account.settings.loginHistory.modal.noData")}
      isLoading={isLoading}
      hideOverlay={true}
      handleSort={handleTableSort}
      activeSortKey={sortKey}
      sortDirection={sortDirection === 1 ? "ASC" : "DESC"}
     />
    </div>

    {/* Pagination */}
    {totalPages > 1 && (
     <CustomPagination
      totalPages={totalPages}
      page={currentPage}
      handlePageChange={handlePageChange}
     />
    )}
   </div>
  </div>
 );
};

export default LoginHistoryModal;
