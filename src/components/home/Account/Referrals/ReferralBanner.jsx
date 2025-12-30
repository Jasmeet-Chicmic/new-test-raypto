import React from "react";
import { useTranslation } from "react-i18next";
import { StyleReferralBanner } from "./styles";

const ReferralBanner = () => {
  const { t } = useTranslation();
  return (
    <StyleReferralBanner>
      <div className="banner-title">{t("account.referrals.bannerTitle")}</div>
      <div className="content-section">
        <div>
          <div className="text">{t("account.referrals.totalWagered")}</div>
          <div className="value">$0.00</div>
        </div>
        <div>
          <div className="text">{t("account.referrals.totalCommission")}</div>
          <div className="value" style={{ color: "#7AC753" }}>
            $0.00
          </div>
        </div>
      </div>
      {/* <button className="button" disabled="" style={{ minWidth: "256px" }}>
        {t("account.referrals.nothingToClaim")}
      </button> */}
    </StyleReferralBanner>
  );
};

export default ReferralBanner;
