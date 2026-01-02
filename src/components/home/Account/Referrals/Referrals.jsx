import React, {useState, useMemo, useEffect, useCallback, useRef} from "react";
import {useTranslation} from "react-i18next";
import {Copy, Check, User, Search, X, Info} from "lucide-react";

// assets
import {ReactComponent as FLOW} from "../../../../assets/images/Frame (49).svg?react";
import IMAGES from "../../../../assets/images";
import {CURRENCY_INFO} from "../../../../constants/constants";
import AccountPageTitle from "../Common/AccountPageTitle";
import {StyleProfile} from "../Profile/styles";
import ReferralBanner from "./ReferralBanner";
import CustomTable from "../../../Common/CustomTable/CustomTable";
import CustomPagination from "../../../Common/CustomPagination";
import SearchFilter from "../../../Common/Inputs/SearchFilter";
import DateRangeFilter from "../../../Common/Inputs/DateRangeFilter";
import {
 useGetReferredUsersQuery,
 useGetReferredUsersStatsQuery,
 useGetProfileQuery,
 useGetReferralConfigQuery,
} from "../../../../store/api/userApi";
import {formatDate} from "../../../../utils/formatters";
import {useClickOutside} from "../../../../hooks/useClickOutside";
import "./Referrals.css";

const ITEMS_PER_PAGE = 10;

const Referrals = () => {
 const {t} = useTranslation();
 const [copied, setCopied] = useState(false);
 const [currentPage, setCurrentPage] = useState(0);
 const [showInfoPopover, setShowInfoPopover] = useState(false);
 const popoverRef = useRef(null);

 // Filter states
 const [searchInput, setSearchInput] = useState("");
 const [searchString, setSearchString] = useState("");
 const [fromDate, setFromDate] = useState("");
 const [toDate, setToDate] = useState("");
 const [sortKey, setSortKey] = useState("createdAt");
 const [sortDirection, setSortDirection] = useState(-1); // -1 = desc, 1 = asc

 // Debounce search input
 useEffect(() => {
  const timer = setTimeout(() => {
   setSearchString(searchInput);
   setCurrentPage(0); // Reset to first page on search
  }, 500);
  return () => clearTimeout(timer);
 }, [searchInput]);

 // Reset page when filters change
 useEffect(() => {
  setCurrentPage(0);
 }, [fromDate, toDate, sortKey, sortDirection]);

 // Fetch profile to get referral code
 const {data: profileData} = useGetProfileQuery();
 const referralCode = profileData?.data?.referralCode || "";

 // Memoize query arguments to ensure stability and help debugging
 const queryArgs = useMemo(
  () => ({
   skip: currentPage * ITEMS_PER_PAGE,
   limit: ITEMS_PER_PAGE,
   sortKey,
   sortDirection,
   searchString: searchString || undefined,
   fromDate: fromDate || undefined,
   toDate: toDate || undefined,
  }),
  [currentPage, sortKey, sortDirection, searchString, fromDate, toDate]
 );

 // Fetch referred users from API with filters
 const {data: referredUsersData, isLoading} =
  useGetReferredUsersQuery(queryArgs);

 // Fetch referral stats from API
 const {data: referralStatsData} = useGetReferredUsersStatsQuery();

 const referredUsers = referredUsersData?.data?.data || [];
 const totalCount = referredUsersData?.data?.count || 0;
 const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE) || 1;

 // Get stats from API response
 const referralStats = referralStatsData?.data || {};
 const totalCommission = referralStats.totalCommission || 0;
 const totalReward = referralStats.totalReward || 0;
 const totalWagered = referralStats.totalWagered || 0;
 const referralCurrency = referredUsers[0]?.rewardAmount?.currency;

 // Fetch referral config for info popover
 const {data: referralConfigData} = useGetReferralConfigQuery(3);
 const referralConfig =
  referralConfigData?.data?.referralRewardConfig?.[0] || {};
 const minimumBetCount = referralConfig.betCount || 0;
 const minimumBetAmount = referralConfig.minimumBetAmount || 0;
 const rewardAmount = referralConfig.rewardAmountNonWithdrawable || 0;
 const commissionPercentage = referralConfig.commissionPercentage || 0;

 // Close popover when clicking outside
 useClickOutside(popoverRef, () => setShowInfoPopover(false));

 const handleCopyCode = async () => {
  if (!referralCode) return;
  try {
   await navigator.clipboard.writeText(referralCode);
   setCopied(true);
   setTimeout(() => setCopied(false), 2000);
  } catch (err) {
   console.error("Failed to copy:", err);
  }
 };

 const handlePageChange = (page) => {
  setCurrentPage(page);
 };

 // Handle sort from CustomTable
 const handleTableSort = (newSortKey, direction) => {
  console.log("Referrals: handleTableSort called with:", newSortKey, direction);
  setSortKey(newSortKey);
  setSortDirection(direction === "ASC" ? 1 : -1);
 };

 // Truncate wallet address helper
 const truncateWallet = (wallet) => {
  if (!wallet) return "Anonymous";
  return `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;
 };

 // Get currency icon from currency value
 const getCurrencyIcon = (currencyId) => {
  if (currencyId && CURRENCY_INFO[currencyId]) {
   const iconKey = CURRENCY_INFO[currencyId].iconKey;
   return IMAGES[iconKey] || IMAGES.ethcurrency;
  }
  return IMAGES.ethcurrency;
 };

 // Column configuration for CustomTable
 const columns = useMemo(
  () => [
   {
    header: t("account.referrals.table.user"),
    accessor: "name",
    sortable: true,
    sortKey: "name",
    render: (row) => (
     <div className="referral-user-cell">
      <div className="referral-user-avatar">
       <User size={16} />
      </div>
      <span>{row.name || truncateWallet(row.wallet)}</span>
     </div>
    ),
   },
   {
    header: t("account.referrals.table.joinedDate"),
    accessor: "createdAt",
    sortable: true,
    sortKey: "createdAt",
    render: (row) => formatDate(row.createdAt),
   },
   {
    header: t("account.referrals.table.rewardAmount"),
    accessor: "rewardAmount",
    render: (row) => {
     const rewardAmount = row.rewardAmount?.nonWithdrawable || 0;
     const currencyId = row.rewardAmount?.currency;
     return (
      <div className="referral-currency-cell">
       <img
        src={getCurrencyIcon(currencyId)}
        alt=""
        className="referral-currency-icon"
       />
       <span>{rewardAmount.toFixed(2)}</span>
      </div>
     );
    },
   },
   {
    header: t("account.referrals.table.totalWagered"),
    accessor: "totalWageredAmount",
    render: (row) => {
     const totalWagered = row.totalWageredAmount || 0;
     const currencyId = row.rewardAmount?.currency;
     return (
      <div className="referral-currency-cell">
       <img
        src={getCurrencyIcon(currencyId)}
        alt=""
        className="referral-currency-icon"
       />
       <span>{totalWagered.toFixed(2)}</span>
      </div>
     );
    },
   },
   {
    header: t("account.referrals.table.commissionPercentage"),
    accessor: "commissionPercentage",
    render: (row) => {
     const percentage = row.commissionPercentage || 0;
     return <span>{percentage}%</span>;
    },
   },
   {
    header: t("account.referrals.table.commission"),
    accessor: "commission",
    render: (row) => {
     const commission = row.commission || 0;
     const currencyId = row.rewardAmount?.currency;
     return (
      <div className="referral-currency-cell">
       <img
        src={getCurrencyIcon(currencyId)}
        alt=""
        className="referral-currency-icon"
       />
       <span>{commission.toFixed(2)}</span>
      </div>
     );
    },
   },
  ],
  [t]
 );

 return (
  <StyleProfile>
   <AccountPageTitle icon={FLOW} title={t("common.referrals")} />

   <ReferralBanner
    totalWagered={totalWagered}
    totalCommission={totalCommission}
    currencyId={referralCurrency}
    claimableAmount={totalReward}
   />

   {/* Referral Code Section */}
   <div className="referral-code-section">
    <div className="referral-title-with-info">
     <h3 className="referral-section-title">
      {t("account.referrals.yourReferralCode")}
     </h3>
     <div className="referral-info-container" ref={popoverRef}>
      <button
       type="button"
       className="referral-info-button"
       onClick={() => setShowInfoPopover(!showInfoPopover)}
       aria-label="Referral Info"
      >
       <Info size={16} />
      </button>
      {showInfoPopover && (
       <div className="referral-info-popover">
        <h4>{t("account.referrals.infoPopover.title")}</h4>
        <p className="referral-reward-info">
         {
          t("account.referrals.infoPopover.rewardInfo", {
           commission: commissionPercentage,
          }).split("%REWARD%")[0]
         }
         <img
          src={getCurrencyIcon(referralConfig.currency)}
          alt="Currency"
          className="referral-info-currency-icon inline"
         />
         {rewardAmount}
         {
          t("account.referrals.infoPopover.rewardInfo", {
           commission: commissionPercentage,
          }).split("%REWARD%")[1]
         }
        </p>
        <p>{t("account.referrals.infoPopover.description")}</p>
        <div className="referral-info-items">
         <div className="referral-info-item">
          <span className="referral-info-label">
           {t("account.referrals.infoPopover.minimumBets")}:
          </span>
          <span className="referral-info-value">
           {minimumBetCount} {t("account.referrals.infoPopover.bets")}
          </span>
         </div>
         <div className="referral-info-item">
          <span className="referral-info-label">
           {t("account.referrals.infoPopover.minimumBetAmount")}:
          </span>
          <span className="referral-info-value">
           <img
            src={getCurrencyIcon(referralConfig.currency)}
            alt="Currency"
            className="referral-info-currency-icon"
           />
           {minimumBetAmount}
          </span>
         </div>
        </div>
       </div>
      )}
     </div>
    </div>
    <div className="referral-code-container w-full">
     <input
      type="text"
      className="referral-code-input"
      value={referralCode}
      readOnly
     />
     <button
      type="button"
      className="referral-copy-button lg:absolute m-auto top-[3px] right-2 h-10"
      onClick={handleCopyCode}
     >
      {copied ? (
       <>
        <Check size={18} />
        <span>{t("account.referrals.copied")}</span>
       </>
      ) : (
       <>
        <Copy size={18} />
        <span>{t("account.referrals.copy")}</span>
       </>
      )}
     </button>
    </div>
   </div>

   {/* Referred Users Section */}
   <div className="referral-users-section">
    <h3 className="referral-section-title">
     {t("account.referrals.referredUsers")} ({totalCount})
    </h3>

    {/* Filter Section */}
    {
     <div className="referral-filters">
      <SearchFilter
       value={searchInput}
       onChange={setSearchInput}
       placeholder={t("account.referrals.searchPlaceholder")}
      />

      <DateRangeFilter
       fromDate={fromDate}
       toDate={toDate}
       onFromDateChange={setFromDate}
       onToDateChange={setToDate}
       labels={{
        from: t("account.referrals.fromDate"),
        to: t("account.referrals.toDate"),
       }}
      />

      {/* Clear Filters */}
      {(searchInput || fromDate || toDate) && (
       <button
        type="button"
        className="referral-filter-clear-all"
        onClick={() => {
         setSearchInput("");
         setFromDate("");
         setToDate("");
        }}
       >
        {t("account.referrals.clearFilters")}
       </button>
      )}
     </div>
    }

    <div className="w-full lg:max-w-[600px] xl:max-w-[720px] overflow-x-auto">
     <CustomTable
      columns={columns}
      data={referredUsers}
      rowKey={(row) => row._id || row.id}
      noDataText={t("account.referrals.noReferredUsers")}
      isLoading={isLoading}
      hideOverlay={true}
      handleSort={handleTableSort}
      activeSortKey={sortKey}
      sortDirection={sortDirection === 1 ? "ASC" : "DESC"}
      className="w-full referral-table"
     />
    </div>

    {totalPages > 1 && (
     <CustomPagination
      totalPages={totalPages}
      page={currentPage}
      handlePageChange={handlePageChange}
     />
    )}
   </div>

   {/* Partnership Info */}
   <div className="section-divider">
    <div
     style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
     }}
    >
     <p
      style={{
       color: "#97B588",
       fontSize: "14px",
       fontStyle: "normal",
       fontWeight: "400",
       lineHeight: "21.6px",
      }}
     >
      {t("account.referrals.partnershipText")}{" "}
      <span
       style={{
        color: "#7AC753",
        fontSize: "14px",
        fontStyle: "normal",
        fontWeight: "400",
        lineHeight: "16.8px",
       }}
      >
       {t("account.referrals.partnershipLink")}
      </span>
      .
     </p>
    </div>
   </div>
  </StyleProfile>
 );
};

export default Referrals;
