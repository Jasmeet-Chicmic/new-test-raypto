import React, { useMemo } from "react";
import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { useTranslation } from "react-i18next";
import { useGetGameConfigForUserQuery } from "../../../store/api/gamesApi";
import { CURRENCIES } from "../Inputs/CurrencyDropdown";
import CurrencyIcon from "../../Pages/Casino/Mines/components/CurrencyIcon";
import { formatCurrency } from "../../../utils/formatters";

/**
 * A reusable Max Win display component used across all casino games.
 * Displays formatted text with a highlighted amount and currency icon.
 * If gameType is provided, it fetches the max profit from the game config API.
 * 
 * @param {Object} props
 * @param {string} props.label - The label text (e.g., "Max Win")
 * @param {string|number} props.amount - Fallback amount to display if no API data
 * @param {number} props.currency - The selected currency ID (from CURRENCY constant)
 * @param {number} props.gameType - The game type ID (from GAME_TYPES constant) for API fetching
 * @param {string} props.className - Additional CSS classes
 */
const MaxWinDisplay = ({ label, amount, currency, gameType, className = "" }) => {
    const { t } = useTranslation();
    const displayLabel = label || t("games.common.maxWin");

    // Fetch game config for max profit limits
    const { data: gameConfigResponse, isLoading } = useGetGameConfigForUserQuery(
        { gameType },
        { skip: !gameType }
    );

    // Get selected currency info for icon
    const selectedCurrency = useMemo(() =>
        CURRENCIES.find((item) => item.value === currency) || CURRENCIES[0],
        [currency]
    );

    // Get max profit from API for the selected currency
    const maxProfit = useMemo(() => {
        if (gameConfigResponse?.data?.amountLimit && currency) {
            const currencyLimit = gameConfigResponse.data.amountLimit.find(
                (limit) => limit.currency === currency
            );
            if (currencyLimit) {
                return currencyLimit.maxProfit;
            }
        }
        // Fallback to provided amount
        return amount;
    }, [gameConfigResponse, currency, amount]);

    // Format the amount with commas
    const formattedAmount = typeof maxProfit === 'number'
        ? maxProfit.toLocaleString()
        : maxProfit;

    // Show skeleton while loading
    if (isLoading && gameType) {
        return (
            <div className={`mine-button-bx w-full ${className}`}>
                <p className="font-semibold flex items-center gap-1 justify-center">
                    {displayLabel}:
                    <span className="text-[#7AC753] flex items-center gap-1">
                        <CurrencyIcon src={selectedCurrency?.icon} className="h-4 w-4" />
                        <Skeleton width={80} height={16} baseColor="#222324" highlightColor="#355421" />
                    </span>
                </p>
            </div>
        );
    }

    return (
        <div className={`mine-button-bx w-full ${className}`}>
            <p className="font-semibold flex items-center gap-1 justify-center">
                {displayLabel}:
                <span className="text-[#7AC753] flex items-center gap-1">
                    <CurrencyIcon src={selectedCurrency?.icon} className="h-4 w-4" />
                    {formattedAmount}
                </span>
            </p>
        </div>
    );
};

MaxWinDisplay.propTypes = {
    label: PropTypes.string,
    amount: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    currency: PropTypes.number,
    gameType: PropTypes.number,
    className: PropTypes.string,
};

export default MaxWinDisplay;


