import React, {useState, useMemo} from "react";
import {useTranslation} from "react-i18next";
import {Copy, Check, User} from "lucide-react";

// assets
import {ReactComponent as FLOW} from "../../../../assets/images/Frame (49).svg?react";
import AccountPageTitle from "../Common/AccountPageTitle";
import {StyleProfile} from "../Profile/styles";
import ReferralBanner from "./ReferralBanner";
import CustomTable from "../../../Common/CustomTable/CustomTable";
import CustomPagination from "../../../Common/CustomPagination";
import {useGetReferredUsersQuery} from "../../../../store/api/userApi";
import "./Referrals.css";

// Dummy referral code
const DUMMY_REFERRAL_CODE = "RAYPTO-REF-2024XYZ";
const ITEMS_PER_PAGE = 10;

const Referrals = () => {
 const {t} = useTranslation();
 const [copied, setCopied] = useState(false);
 const [currentPage, setCurrentPage] = useState(0); // 0-indexed for pagination component

 // Fetch referred users from API
 const {data: referredUsersData, isLoading} = useGetReferredUsersQuery({
  skip: currentPage * ITEMS_PER_PAGE,
  limit: ITEMS_PER_PAGE,
  sortDirection: -1,
 });

 const referredUsers = referredUsersData?.data?.docs || [];
 const totalPages = referredUsersData?.data?.totalPages || 1;
 const totalCount = referredUsersData?.data?.totalDocs || 0;

 const handleCopyCode = async () => {
  try {
   await navigator.clipboard.writeText(DUMMY_REFERRAL_CODE);
   setCopied(true);
   setTimeout(() => setCopied(false), 2000);
  } catch (err) {
   console.error("Failed to copy:", err);
  }
 };

 const handlePageChange = (page) => {
  setCurrentPage(page);
 };

 // Format date helper
 const formatDate = (dateString) => {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
   year: "numeric",
   month: "short",
   day: "numeric",
  });
 };

 // Truncate wallet address helper
 const truncateWallet = (wallet) => {
  if (!wallet) return "Anonymous";
  return `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;
 };

 // Column configuration for CustomTable - only name and joined date
 const columns = useMemo(
  () => [
   {
    header: t("account.referrals.table.user"),
    accessor: "name",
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
    render: (row) => formatDate(row.createdAt),
   },
  ],
  [t]
 );

 return (
  <StyleProfile>
   <AccountPageTitle icon={FLOW} title={t("common.referrals")} />

   <ReferralBanner />

   {/* Referral Code Section */}
   <div className="referral-code-section">
    <h3 className="referral-section-title">
     {t("account.referrals.yourReferralCode")}
    </h3>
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
     {t("account.referrals.referredUsers")} ({totalCount})
    </h3>

    <CustomTable
     columns={columns}
     data={referredUsers}
     rowKey={(row) => row._id || row.id}
     noDataText={t("account.referrals.noReferredUsers")}
     isLoading={isLoading}
     hideOverlay={true}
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
