import React from "react";
import {useTranslation} from "react-i18next";
import IMAGES from "../../../../assets/images";
import {CURRENCY_INFO} from "../../../../constants/constants";
import {StyleReferralBanner} from "./styles";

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
  <StyleReferralBanner>
   <div className="banner-title">{t("account.referrals.bannerTitle")}</div>
   <div className="content-section">
    <div>
     <div className="text">{t("account.referrals.totalReward")}</div>
     <div className="referral-currency-cell">
      <img
       src={getCurrencyIcon(currencyId)}
       alt=""
       className="referral-currency-icon"
      />
      <span className="value">{claimableAmount.toFixed(2)}</span>
     </div>
    </div>
    <div>
     <div className="text">{t("account.referrals.totalWagered")}</div>
     <div className="referral-currency-cell">
      <img
       src={getCurrencyIcon(currencyId)}
       alt=""
       className="referral-currency-icon"
      />
      <span className="value">{totalWagered.toFixed(2)}</span>
     </div>
    </div>
    <div>
     <div className="text">{t("account.referrals.totalCommission")}</div>
     <div className="referral-currency-cell">
      <img
       src={getCurrencyIcon(currencyId)}
       alt=""
       className="referral-currency-icon"
      />
      <span className="value" style={{color: "#7AC753"}}>
       {totalCommission.toFixed(2)}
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
