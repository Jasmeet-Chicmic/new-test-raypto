import React, {useCallback, useMemo, useState} from "react";
import {useTranslation} from "react-i18next";

import {useAppSelector} from "../../../store/hooks";
import IMAGES from "../../../assets/images";
import CustomTable from "../../Common/CustomTable";
import CustomPagination from "../../Common/CustomPagination";
import {
 useGetBetsHistoryQuery,
 GAME_HISTORY_TYPE,
} from "../../../store/api/gamesApi";
import {GAME_TYPES} from "../../../constants/constants";
import useIsMobile from "../../../hooks/useIsMobile";
import SelectDropdown from "../../Common/Dropdowns/SelectDropdown";
import "./MyBetsTable.css";

const currencyIcons = [
 IMAGES.ethcurrency,
 IMAGES.solcurrency,
 IMAGES.bitcoincurrency,
 IMAGES.dogecurrency,
 IMAGES.trxcurrency,
 IMAGES.bnbcurrency,
];

// Game type options for dropdown filter - labels use game names directly (no translation except All Games)
const GAME_TYPE_OPTIONS = [
 {value: "", labelKey: "table.allGames"},
 {value: GAME_TYPES.DICE, label: "Dice"},
 {value: GAME_TYPES.MINES, label: "Mines"},
 {value: GAME_TYPES.KENO, label: "Keno"},
 {value: GAME_TYPES.LIMBO, label: "Limbo"},
 {value: GAME_TYPES.DRAGON_TOWER, label: "Tower"},
 {value: GAME_TYPES.CASES, label: "Cases"},
 {value: GAME_TYPES.WHEEL, label: "Wheel"},
 {value: GAME_TYPES.FLIP, label: "Coin Flip"},
 {value: GAME_TYPES.ROCK_PAPER_SCISSORS, label: "RPS"},
 {value: GAME_TYPES.SLIDE, label: "Slide"},
];

/**
 * MyBetsTable - Standalone table component for displaying user's bets
 * Uses CustomTable with same UI as NewTableView but only shows My Bets
 */
const MyBetsTable = () => {
 const {t} = useTranslation();
 const token = useAppSelector((state) => state.auth.token);
 const isMobile = useIsMobile();

 // Pagination state (0-indexed to match react-headless-pagination)
 const [currentPage, setCurrentPage] = useState(0);
 const itemsPerPage = 10;

 // Sorting state - only createdAt is sortable
 const [sortDirection, setSortDirection] = useState(-1);

 // Game type filter state
 const [selectedGameType, setSelectedGameType] = useState("");

 // Handle sort change from CustomTable - only createdAt
 const handleSort = useCallback((key, direction) => {
  if (key === "createdAt") {
   setSortDirection(direction === "ASC" ? 1 : -1);
   setCurrentPage(0); // Reset to first page when sorting changes
  }
 }, []);

 // Handle game type filter change
 const handleGameTypeChange = useCallback((value) => {
  setSelectedGameType(value);
  setCurrentPage(0); // Reset to first page when filter changes
 }, []);

 // Build query params
 const queryParams = useMemo(() => {
  const params = {
   type: GAME_HISTORY_TYPE.USER,
   gameType: selectedGameType,
   limit: itemsPerPage,
   sortKey: "createdAt",
   sortDirection: sortDirection,
   page: currentPage,
  };

  return params;
 }, [currentPage, sortDirection, selectedGameType]);

 // Fetch bets history from API
 const {
  data: apiData,
  isLoading,
  isError,
 } = useGetBetsHistoryQuery(queryParams, {
  refetchOnMountOrArgChange: true,
  skip: !token, // Skip if not logged in
 });

 // Get bets data from API response
 const betsData = useMemo(() => {
  return apiData?.data?.data || [];
 }, [apiData]);

 const totalCount = apiData?.data?.count || 0;
 const totalPages = Math.ceil(totalCount / itemsPerPage);

 // Map game type to game name
 const getGameName = (type) => {
  const gameNames = {
   [GAME_TYPES.DICE]: "Dice",
   [GAME_TYPES.MINES]: "Mines",
   [GAME_TYPES.KENO]: "Keno",
   [GAME_TYPES.LIMBO]: "Limbo",
   [GAME_TYPES.DRAGON_TOWER]: "Tower",
   [GAME_TYPES.CASES]: "Cases",
   [GAME_TYPES.WHEEL]: "Wheel",
   [GAME_TYPES.FLIP]: "Coin Flip",
   [GAME_TYPES.ROCK_PAPER_SCISSORS]: "RPS",
   [GAME_TYPES.SLIDE]: "Slide",
  };
  return gameNames[type];
 };

 // Define columns configuration - only createdAt is sortable
 const columns = useMemo(() => {
  const baseColumns = [
   {
    header: t("table.game"),
    className: "th-collection",
    tdClassName: "game",
    accessor: "type",
    render: (row) => (
     <>
      <a>
       <div className="game-icon">
        <img loading="lazy" src={IMAGES.slotIcon} alt={getGameName(row.type)} />
       </div>
       {getGameName(row.type)}
      </a>
     </>
    ),
   },
  ];

  // Add additional columns only if not mobile
  if (!isMobile) {
   baseColumns.push(
    {
     header: t("table.transactionId"),
     className: "table-transaction-id th-borrow",
     tdClassName: "table-transaction-id table-value",
     accessor: "_id",
     render: (row) => <span>{row._id ? row._id : "-"}</span>,
    },
    {
     header: t("table.timeDate"),
     className: "table-time-date th-borrow",
     tdClassName: "table-time-date table-value",
     accessor: "createdAt",
     sortable: true,
     sortKey: "createdAt",
     render: (row) => (
      <span>
       {row.createdAt
        ? new Date(row.createdAt).toLocaleString([], {
           year: "numeric",
           month: "2-digit",
           day: "2-digit",
           hour: "2-digit",
           minute: "2-digit",
          })
        : "-"}
      </span>
     ),
    },
    {
     header: t("table.betAmount"),
     className: "th-borrow",
     tdClassName: "table-value",
     accessor: "betAmount",
     render: (row) => (
      <div className="flex items-center gap-1">
       <img
        loading="lazy"
        src={currencyIcons[0]}
        alt="currency"
        className="w-[14px] h-[14px]"
       />
       <span>{row.betAmount?.toFixed(2) || "0.00"}</span>
      </div>
     ),
    },
    {
     header: t("table.multiplier"),
     className: "th-borrow",
     tdClassName: "table-value",
     accessor: "rewardMultiplier",
     render: (row) => (
      <span>{row.rewardMultiplier?.toFixed(2) || "0.00"}x</span>
     ),
    }
   );
  }

  // Always add payout column
  baseColumns.push({
   header: t("table.payout"),
   className: "th-borrow",
   tdClassName: "table-value",
   accessor: "rewardAmount",
   render: (row) => (
    <div className="flex items-center gap-1">
     <img
      loading="lazy"
      src={currencyIcons[0]}
      alt="currency"
      className="w-[14px] h-[14px]"
     />
     <span>{row.rewardAmount?.toFixed(2) || "0.00"}</span>
    </div>
   ),
  });

  return baseColumns;
 }, [isMobile, t]);

 // Show login message if not authenticated
 if (!token) {
  return (
   <div className="my-bets-container">
    <div className="my-bets-header">
     <div className="my-bets-tab">
      <button className="my-bets-tab-button">{t("table.myBets")}</button>
     </div>
    </div>
    <div className="my-bets-table-wrapper">
     <div className="leaderboard-in">
      <div
       className="no-text-outer"
       style={{textAlign: "center", padding: "20px"}}
      >
       <h5 className="no-text text-[#97B588]">{t("table.loginToViewBets")}</h5>
      </div>
     </div>
    </div>
   </div>
  );
 }

 return (
  <div className="my-bets-container">
   <div className="my-bets-header">
    <div className="my-bets-tab">
     <button className="my-bets-tab-button">{t("table.myBets")}</button>
    </div>

    {/* Game Type Filter Dropdown */}
    <div className="my-bets-filter">
     <SelectDropdown
      options={GAME_TYPE_OPTIONS.map((opt) => ({
       value: opt.value,
       label: opt.labelKey ? t(opt.labelKey) : opt.label,
      }))}
      value={selectedGameType}
      onChange={handleGameTypeChange}
      placeholder={t("table.allGames")}
      size="md"
     />
    </div>
   </div>

   <div className="my-bets-table-wrapper">
    <CustomTable
     columns={columns}
     data={isError ? [] : betsData}
     rowKey={(row, index) => row._id || `${index}`}
     noDataText={t("table.noBetsFound")}
     isLoading={isLoading}
     enableScrollAnimation={false}
     handleSort={handleSort}
     activeSortKey="createdAt"
     sortDirection={sortDirection === 1 ? "ASC" : "DESC"}
     className="p-0 m-0 w-full overflow-auto"
    />
   </div>

   {totalPages > 1 && (
    <div className="my-bets-pagination">
     <CustomPagination
      totalPages={totalPages}
      page={currentPage}
      handlePageChange={setCurrentPage}
      pageRefIndicator={true}
     />
    </div>
   )}
  </div>
 );
};

export default MyBetsTable;
