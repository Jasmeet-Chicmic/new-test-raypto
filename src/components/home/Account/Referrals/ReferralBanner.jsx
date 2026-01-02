import React from "react";
import {useTranslation} from "react-i18next";
import IMAGES from "../../../../assets/images";
import {CURRENCY_INFO} from "../../../../constants/constants";
import {StyleReferralBanner} from "./styles";
import { formatCurrency } from "../../../../utils/formatters";

const ReferralBanner = ({
 totalWagered = 0,
 totalCommission = 0,
 currencyId,
 claimableAmount = 0,
}) => {
 const {t} = useTranslation();

 const getCurrencyIcon = (currId) => {
  if (currId && CURRENCY_INFO[currId]) {
   const iconKey = CURRENCY_INFO[currId].iconKey;
   return IMAGES[iconKey] || IMAGES.ethcurrency;
  }
  return IMAGES.ethcurrency;
 };
 return (
  <StyleReferralBanner className=" p-6 lg:p-10">
   <div className="banner-title mb-4">{t("account.referrals.bannerTitle")}</div>
   <div className="content-section flex flex-col max-w-xs justify-items-start align-items-start">
    <div className="flex flex-row justify-between gap-4 items-center reward-bg p-4">
     <div className="text-[15px] font-[600] text-white m-0 !p-0">{t("account.referrals.totalReward")}</div>
     <div className="referral-currency-cell">
      <img
       src={getCurrencyIcon(currencyId)}
       alt=""
       className="referral-currency-icon"
      />
      <span className="value text-[15px] font-[600] text-white">{formatCurrency(claimableAmount)}</span>
     </div>
    </div>
    <div className="flex flex-row justify-between gap-4 items-center reward-bg p-4">
     <div className="text-[15px] font-[600] text-white m-0 !p-0">{t("account.referrals.totalWagered")}</div>
     <div className="referral-currency-cell">
      <img
       src={getCurrencyIcon(currencyId)}
       alt=""
       className="referral-currency-icon"
      />
      <span className="value text-[15px] font-[600] text-white">{formatCurrency(totalWagered)}</span>
     </div>
    </div>
    <div className="flex flex-row justify-between gap-4 items-center reward-bg p-4">
     <div className="text-[15px] font-[600] text-white m-0 !p-0">{t("account.referrals.totalCommission")}</div>
     <div className="referral-currency-cell">
      <img
       src={getCurrencyIcon(currencyId)}
       alt=""
       className="referral-currency-icon"
      />
      <span className="value text-[15px] font-[600] text-white">
       {formatCurrency(totalCommission)}
      </span>
     </div>
    </div>
   </div>
   {/* <button
    className="button"
    disabled={claimableAmount <= 0}
    style={{minWidth: "256px"}}
   >
    {claimableAmount > 0
     ? `${t("account.referrals.claim")} ${claimableAmount.toFixed(2)}`
     : t("account.referrals.nothingToClaim")}
   </button> */}
  </StyleReferralBanner>
 );
};

export default ReferralBanner;
