import React, { useMemo } from "react";
import { useTranslation } from "react-i18next";

// assest

import { ReactComponent as BUGER } from "../../../../assets/images/Frame (50).svg?react";

import { useParams } from "react-router-dom";
import AccountPageTitle from "../Common/AccountPageTitle";
import AccountTabs from "../Common/AccountTabs/AccountTabs";
import { StyleProfile } from "../Profile/styles";
import { CURRENCY, CURRENCY_INFO } from "../../../../constants/constants";

// Generate tabs dynamically from CURRENCY_INFO
const Withdrawals = () => {
  const { t } = useTranslation();
  const { tab } = useParams();

  const tabs = useMemo(() => [
    {
      url: "/account/withdrawals/ALL",
      label: t("account.tabs.allChains"),
    },
    ...Object.entries(CURRENCY).map(([code]) => ({
      url: `/account/withdrawals/${code}`,
      label: CURRENCY_INFO[CURRENCY[code]]?.code || code,
    })),
  ], [t]);

  const renderTabContent = () => {
    if (tab) {
      return (
        <div style={{ margin: "0 auto", padding: "24px 0px" }}>
          <div
            style={{
              display: "inline-flex",
              padding: "23px 32px",
              alignItems: "flex-start",
              gap: "10px",
              borderRadius: "8px",
              background: "rgba(15, 17, 26, 0.55)",
            }}
          >
            <p
              style={{
                color: "#97B588",
                fontSize: "18px",
                fontStyle: "normal",
                fontWeight: "400",
                lineHeight: "21.6px",
              }}
            >
              {t("account.noEntries")}
            </p>
          </div>
        </div>
      );
    } else if (tab === "users") {
      return <div>Content for Referred Users tab</div>;
    } else {
      return <div>Invalid tab selected</div>;
    }
  };
  return (
    <StyleProfile>
      <AccountPageTitle icon={BUGER} title={t("common.withdrawals")} />

      <AccountTabs tabs={tabs} className="account-tabs" />

      {renderTabContent()}
    </StyleProfile>
  );
};

export default Withdrawals;
