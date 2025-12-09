import React, { useEffect, useMemo, useState } from "react";

//assets
import { ReactComponent as IMG1 } from "../../../assets/images/Frame (28).svg?react";

import SectionHeader from "../../Common/SectionHeader/SectionHeader";
import { useAppSelector } from "../../../store/hooks";
import IMAGES from "../../../assets/images";
import NumberDropdown from "../../Common/NumberDropdown/NumberDropdown";
import useIsMobile from "../../../hooks/useIsMobile";
import CustomTable from "../../Common/CustomTable";
import CustomPagination from "../../Common/CustomPagination";
import { useGetBetsHistoryQuery, GAME_HISTORY_TYPE } from "../../../store/api/gamesApi";

const currencyIcons = [
  IMAGES.solcurrency,
  IMAGES.bitcoincurrency,
  IMAGES.ethcurrency,
  IMAGES.dogecurrency,
  IMAGES.trxcurrency,
  IMAGES.bnbcurrency,
];

const BASE_FILTER_OPTIONS = ["ALL BETS", "BIG WINS"];
const LOGGED_IN_FILTER_OPTIONS = ["MY BETS", ...BASE_FILTER_OPTIONS];

const NewTableView = () => {
  const { isTabletScreen, isLoggedIn } = useAppSelector((state) => state.ui);
  const isMobile = useIsMobile();
  const filterOptions = useMemo(
    () => (isLoggedIn ? LOGGED_IN_FILTER_OPTIONS : BASE_FILTER_OPTIONS),
    [isLoggedIn]
  );

  const [activeOption, setActiveOption] = useState(filterOptions[0]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1); // 0-indexed
  const itemsPerPage = 10;

  useEffect(() => {
    setActiveOption(filterOptions[0]);
  }, [filterOptions]);

  const handleOptionChange = (option) => {
    setActiveOption(option);
    setCurrentPage(0); // Reset to first page when filter changes
  };

  // Map filter option to API type
  const getHistoryType = () => {
    if (activeOption === "MY BETS") return GAME_HISTORY_TYPE.USER;
    if (activeOption === "BIG WINS") return GAME_HISTORY_TYPE.BIG_WINS;
    return GAME_HISTORY_TYPE.ALL;
  };

  // Fetch bets history from API
  const { data: apiData, isLoading, isError, error } = useGetBetsHistoryQuery({
    type: getHistoryType(),
    limit: itemsPerPage,
    sortKey: 'createdAt',
    sortDirection: -1,
    page: currentPage,
  });

  const betsData = apiData?.data?.data || [];
  const totalCount = apiData?.data?.count || 0;
  const totalPages = Math.ceil(totalCount / itemsPerPage);

  // Map game type to game name
  const getGameName = (type) => {
    const gameTypes = {
      1: 'Dice',
      2: 'Mines',
      3: 'Keno',
      4: 'Limbo',
      5: 'Tower',
    };
    return gameTypes[type] || 'Unknown Game';
  };

  // Define columns configuration
  const columns = useMemo(() => {
    const baseColumns = [
      {
        header: 'Game',
        className: 'th-collection',
        tdClassName: 'game',
        accessor: 'type',
        render: (row) => (
          <>
            <a href={`/casino/${getGameName(row.type).toLowerCase()}`}>
              <div className="game-icon">
                <img src={IMAGES.slotIcon} alt={getGameName(row.type)} />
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
          header: 'User',
          className: 'th-collection',
          tdClassName: 'player',
          accessor: 'user',
          render: (row) => (
            <div className="icon-name" size="14">
              <div className="name" style={{ color: "white", fontWeight: "500" }}>
                {row.user?.name || row.user?.wallet?.slice(0, 6) + '...' || 'Anonymous'}
              </div>
            </div>
          ),
        },
        {
          header: 'Bet Amount',
          className: 'th-borrow',
          tdClassName: 'table-value',
          accessor: 'betAmount',
          render: (row) => (
            <div className="flex items-center gap-1">
              <img src={currencyIcons[0]} alt="currency" className="w-[14px] h-[14px]" />
              <span>${(row.betAmount * 1e9).toFixed(2)}</span>
            </div>
          ),
        },
        {
          header: 'Multiplier',
          className: 'th-borrow',
          tdClassName: 'table-value',
          accessor: 'rewardMultiplier',
          render: (row) => <span>{row.rewardMultiplier?.toFixed(2) || '0.00'}x</span>,
        }
      );
    }

    // Always add payout column
    baseColumns.push({
      header: 'Payout',
      className: 'th-borrow',
      tdClassName: 'table-value',
      accessor: 'rewardAmount',
      render: (row) => (
        <div className="flex items-center gap-1">
          <img src={currencyIcons[0]} alt="currency" className="w-[14px] h-[14px]" />
          <span>${(row.rewardAmount * 1e9).toFixed(2)}</span>
        </div>
      ),
    });

    return baseColumns;
  }, [isMobile]);

  return (
    <div className="bet-header">
      <div className="bet-header-main">
        <div className="flex items-center justify-between">
          <SectionHeader
            iconHeader={null}
            casinoText=""
            hasArrows={false}
            hasFilterOptions={true}
            onOptionChange={handleOptionChange}
            filterOptions={filterOptions}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="text-center py-8">
          <p className="text-[#97B588]">Loading bets history...</p>
        </div>
      ) : isError ? (
        <div className="text-center py-8">
          <p className="text-red-500">Error loading bets: {error?.data?.message || 'Unknown error'}</p>
        </div>
      ) : (
        <>
          <CustomTable
            columns={columns}
            data={betsData}
            rowKey={(row, index) => row._id || `${index}`}
            noDataText="No bets found"
            enableScrollAnimation={false}
            animationInterval={1000}
          />

          {totalPages > 1 && (
            <CustomPagination
              totalPages={totalPages}
              page={currentPage}
              handlePageChange={(page) => {
                console.log("current page", page);

                setCurrentPage(page)
              }}
              pageRefIndicator={true}
            />
          )}
        </>
      )}

      {/* end */}
    </div>
  );
};

export default NewTableView;
