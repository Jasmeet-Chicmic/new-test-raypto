import React from "react";
import { useTranslation } from "react-i18next";
import { formatInputValue } from "../../../../../utils/formatters";

const ProfitAmount = ({ disabled, multiplier, profit, icon }) => {
  const { t } = useTranslation();

  return (
    <div className="mt-0 flex flex-col">
      <div className="bet-bxout p-4">
        <div className="flex justify-between mb-3">
          <p className={`text-[15px] text-[#7AC753] ${disabled ? "text-[#7AC753]" : ""}  font-semibold`}>
            {t("games.common.totalProfit")} ({formatInputValue(multiplier)})x
          </p>
        </div>

        <div
          className={`rounded-full flex w-full items-center ${disabled ? "bg-transparent" : ""
            } `}
        >
          <div className="bet-custom-input w-full gap-2">
            <div className="w-5">{icon}</div>
            <input
              disabled={disabled}
              type="number"
              value={formatInputValue(profit)}
              className={`${disabled ? "bg-[#172c38]" : "bg-[#0f212e]"} text-white w-[90%] text-sm focus:outline-none`}
              readOnly
            />
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProfitAmount;

