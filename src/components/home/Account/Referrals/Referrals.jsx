import React, { useState, useMemo, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { Copy, Check, User, Search, X } from "lucide-react";

// assets
import { ReactComponent as FLOW } from "../../../../assets/images/Frame (49).svg?react";
import IMAGES from "../../../../assets/images";
import { CURRENCY_INFO } from "../../../../constants/constants";
import AccountPageTitle from "../Common/AccountPageTitle";
import { StyleProfile } from "../Profile/styles";
import ReferralBanner from "./ReferralBanner";
import CustomTable from "../../../Common/CustomTable/CustomTable";
import CustomPagination from "../../../Common/CustomPagination";
import SearchFilter from "../../../Common/Inputs/SearchFilter";
import DateRangeFilter from "../../../Common/Inputs/DateRangeFilter";
import {
    useGetReferredUsersQuery,
    useGetProfileQuery,
} from "../../../../store/api/userApi";
import { formatDate } from "../../../../utils/formatters";
import "./Referrals.css";

const ITEMS_PER_PAGE = 10;

const Referrals = () => {
    const { t } = useTranslation();
    const [copied, setCopied] = useState(false);
    const [currentPage, setCurrentPage] = useState(0);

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
    const { data: profileData } = useGetProfileQuery();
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

    console.log("Referrals: Fetching with args:", queryArgs);

    // Fetch referred users from API with filters
    const { data: referredUsersData, isLoading } =
        useGetReferredUsersQuery(queryArgs);

    const referredUsers = referredUsersData?.data?.data || [];
    const totalCount = referredUsersData?.data?.count || 0;
    const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE) || 1;

    // Calculate totals from referredUsersData
    // Note: These totals are based on the current page/filters if the API doesn't provide global totals
    const { calculatedTotals, referralCurrency } = useMemo(() => {
        const totals = {
            totalWagered: 0, // Assuming wageredAmount might be in the data
            totalCommission: 0,
            claimableAmount: 0,
        };

        referredUsers.forEach((user) => {
            totals.totalCommission += user.commission || 0;
            totals.claimableAmount += user.rewardAmount?.nonWithdrawable || 0;
            totals.totalWagered += user.wageredAmount || 0; // Fallback to 0 if not present
        });

        return {
            calculatedTotals: totals,
            referralCurrency: referredUsers[0]?.rewardAmount?.currency,
        };
    }, [referredUsers]);

    console.log("Referrals: Calculated totals:", calculatedTotals);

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
            return IMAGES[iconKey] || IMAGES.bitcoincurrency;
        }
        return IMAGES.bitcoincurrency;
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
                totalWagered={calculatedTotals.totalWagered}
                totalCommission={calculatedTotals.totalCommission}
                currencyId={referralCurrency}
                claimableAmount={calculatedTotals.claimableAmount}
            />

            {/* Referral Code Section */}
            <div className="referral-code-section">
                <h3 className="referral-section-title">
                    {t("account.referrals.yourReferralCode")}
                </h3>
                <div className="referral-code-container">
                    <input
                        type="text"
                        className="referral-code-input"
                        value={referralCode}
                        readOnly
                    />
                    <button
                        type="button"
                        className="referral-copy-button"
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
                {referredUsers.length > 0 && (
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
                )}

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
                />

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
