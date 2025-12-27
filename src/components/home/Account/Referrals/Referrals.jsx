import React, { useState, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Copy, Check, User } from "lucide-react";

// assets
import { ReactComponent as FLOW } from "../../../../assets/images/Frame (49).svg?react";
import AccountPageTitle from "../Common/AccountPageTitle";
import { StyleProfile } from "../Profile/styles";
import ReferralBanner from "./ReferralBanner";
import CustomTable from "../../../Common/CustomTable/CustomTable";
import "./Referrals.css";

// Dummy referral code
const DUMMY_REFERRAL_CODE = "RAYPTO-REF-2024XYZ";

// Dummy referred users data
const DUMMY_REFERRED_USERS = [
  {
    id: 1,
    username: "CryptoKing123",
    joinedDate: "2024-12-15",
    totalWagered: "$1,250.00",
    commission: "$12.50",
  },
  {
    id: 2,
    username: "LuckyPlayer99",
    joinedDate: "2024-12-18",
    totalWagered: "$850.00",
    commission: "$8.50",
  },
  {
    id: 3,
    username: "GamerPro2024",
    joinedDate: "2024-12-20",
    totalWagered: "$2,100.00",
    commission: "$21.00",
  },
  {
    id: 4,
    username: "BlockchainBet",
    joinedDate: "2024-12-22",
    totalWagered: "$450.00",
    commission: "$4.50",
  },
];

const Referrals = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(DUMMY_REFERRAL_CODE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  // Column configuration for CustomTable
  const columns = useMemo(() => [
    {
      header: t("account.referrals.table.user"),
      accessor: "username",
      render: (row) => (
        <div className="referral-user-cell">
          <div className="referral-user-avatar">
            <User size={16} />
          </div>
          <span>{row.username}</span>
        </div>
      ),
    },
    {
      header: t("account.referrals.table.joinedDate"),
      accessor: "joinedDate",
    },
    {
      header: t("account.referrals.table.totalWagered"),
      accessor: "totalWagered",
    },
    {
      header: t("account.referrals.table.yourCommission"),
      accessor: "commission",
      render: (row) => (
        <span className="referral-commission">{row.commission}</span>
      ),
    },
  ], [t]);

  return (
    <StyleProfile>
      <AccountPageTitle icon={FLOW} title={t("common.referrals")} />

      <ReferralBanner />

      {/* Referral Code Section */}
      <div className="referral-code-section">
        <h3 className="referral-section-title">{t("account.referrals.yourReferralCode")}</h3>
        <div className="referral-code-container">
          <input
            type="text"
            className="referral-code-input"
            value={DUMMY_REFERRAL_CODE}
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
          {t("account.referrals.referredUsers")} ({DUMMY_REFERRED_USERS.length})
        </h3>

        <CustomTable
          columns={columns}
          data={DUMMY_REFERRED_USERS}
          rowKey={(row) => row.id}
          noDataText={t("account.referrals.noReferredUsers")}
          isLoading={false}
          hideOverlay={true}
        />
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
