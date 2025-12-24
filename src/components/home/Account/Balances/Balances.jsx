import React from "react";
import { useTranslation } from "react-i18next";

//assets
import { ReactComponent as MONEY } from "../../../../assets/images/Frame (53).svg?react";
import { ReactComponent as SWITCH } from "../../../../assets/images/Frame (55).svg?react";
import { ReactComponent as CIRCLE } from "../../../../assets/images/Frame 507.svg?react";
import COIN from "../../../../assets/images/IMAGE (47).webp";
import AccountPageTitle from "../Common/AccountPageTitle";
import { StyleProfile } from "../Profile/styles";

const BalancesPage = () => {
  const { t } = useTranslation();
  return (
    <StyleProfile>
      <AccountPageTitle icon={MONEY} title={t("account.balances.title")} />

      <div className="section-container">
        <div className="title-container">
          <h3 className="section-title" style={{ margin: "0" }}>
            {t("account.balances.title")}
          </h3>
          <button class="referral-button">{t("account.balances.createReferral")}</button>
        </div>
        <div class="subtitle-container">
          <div class="text-icon">
            <SWITCH className="svg" style={{ width: "14px", height: "14px" }} />
            {t("account.balances.switchBalance")}
          </div>
          <div class="total">
            {t("account.balances.total")}:<span>$0.00</span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: "100%",
            padding: "40px 25px",
            marginTop: "20px",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: "10px",
            borderRadius: "10px",
            background: "rgba(22, 21, 23, 0.5)",
            height: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              margin: "-20px 0",
            }}
          >
            {/* <div className="icon">
              <CIRCLE />
            </div> */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: "8px",
              }}
            >
              <p
                style={{
                  color: "#fff",
                  fontSize: "16px",
                  fontStyle: "normal",
                  fontWeight: "400",
                  lineHeight: "19px",
                }}
              >
                {t("account.balances.main")}
              </p>
              <div
                style={{ display: "flex", alignItems: "center", gap: "8px" }}
              >
                <img loading="lazy"
                  src={COIN}
                  alt="CIRCLE"
                  style={{ width: "17px", height: "16px" }}
                />
                <p
                  style={{
                    color: "#fff",
                    fontSize: "14px",
                    fontStyle: "normal",
                    fontWeight: "400",
                    lineHeight: "19px",
                  }}

                >
                  $0.00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StyleProfile>
  );
};

export default BalancesPage;
