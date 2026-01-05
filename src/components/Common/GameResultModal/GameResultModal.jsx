import React from "react";
import { formatCurrency } from "../../../utils/formatters";
import IMAGES from "../../../assets/images";
import { CURRENCY_INFO } from "../../../constants/constants";
import PropTypes from "prop-types";

const GameResultModal = ({ visible, data }) => {

    if (!visible) return null;

    const multiplier = data?.multiplier || data?.odds || 0;
    const profit = data?.profit || data?.amount || 0;
    const formattedProfit = formatCurrency(profit);

    // Get currency icon from currency value (if provided), otherwise use passed icon
    let currencyIcon = data?.icon;
    if (data?.currency && CURRENCY_INFO[data.currency]) {
        const iconKey = CURRENCY_INFO[data.currency].iconKey;
        currencyIcon = <img loading="lazy" src={IMAGES[iconKey]} alt="" className="h-5 w-5" />;
    }

    return (
        <div className="absolute left-0 top-0 w-full h-full m-auto z-50">
            <div className="w-full h-full absolute m-auto left-0 top-0 rounded-md shadow-md text-center animate-zoomIn bg-[rgba(0,0,0,0.4)]">
                <div className="w-full h-full flex flex-col items-center justify-center absolute m-auto bottom-0 right-0 left-0 top-0 max-w-[200px] max-h-[100px] cashout-outer">
                    <div className="cashout w-[109px] h-[109px] flex flex-col items-center justify-center gap-0 p-2">
                        <div className="text-[#00e701] font-bold text-[1.5rem] leading-[1.5]">
                            {multiplier.toFixed(2)}×
                        </div>
                        <div className="flex items-center gap-2 border-t-2 border-[#00e701]/30 pt-1">
                            {currencyIcon && (
                                <div className="flex items-center justify-center flex-shrink-0">
                                    {currencyIcon}
                                </div>
                            )}
                            <div className="text-[#00e701] font-bold whitespace-nowrap text-[1rem]">
                                {formattedProfit}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

GameResultModal.propTypes = {
    visible: PropTypes.bool,
    data: PropTypes.object,
};
export default GameResultModal;
