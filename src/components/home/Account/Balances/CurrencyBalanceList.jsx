import React, {useMemo, useState, useEffect} from "react";
import {useGetProfileQuery} from "../../../../store/api/userApi";
import useWalletBalance from "../../../../hooks/useWalletBalance";
import {CURRENCY, CURRENCY_INFO} from "../../../../constants/constants";
import IMAGES from "../../../../assets/images";
import {formatCurrency} from "../../../../utils/formatters";
import {useAppDispatch} from "../../../../store/hooks";
import {setWalletDetails} from "../../../../store/slices/walletSlice";
import {
 StyledBalanceListContainer,
 StyledBalanceRow,
} from "./StyledCurrencyBalanceList";
import { useTranslation } from "react-i18next";

const CurrencyBalanceList = () => {
 const dispatch = useAppDispatch();
 const [searchTerm, setSearchTerm] = useState("");
const { t } = useTranslation();
 // Fetch user profile to get wallet details
 const {data: profileData, isLoading} = useGetProfileQuery();

 // Use socket-based real-time wallet details from Redux
 const walletDetailsFromRedux = useWalletBalance();

 // Get walletDetails from profile data
 const walletDetailsFromProfile = profileData?.data?.walletDetails || [];

 // Initialize Redux walletDetails from profile data on first load
 useEffect(() => {
  if (walletDetailsFromProfile.length > 0) {
   dispatch(setWalletDetails(walletDetailsFromProfile));
  }
 }, [walletDetailsFromProfile, dispatch]);

 // Merge profile data with Redux data (Redux takes precedence for real-time updates)
 const mergedWalletDetails = useMemo(() => {
  const merged = {};

  // First, add all from profile
  walletDetailsFromProfile.forEach((detail) => {
   if (detail.currency) {
    merged[detail.currency] = {
     totalBalance: detail.totalBalance || 0,
     withdrawableBalance:
      detail.withdrawableBalance || detail.totalBalance || 0,
     nonWithdrawableBalance: detail.nonWithdrawableBalance || 0,
    };
   }
  });

  // Then override with Redux values (real-time socket updates)
  if (walletDetailsFromRedux) {
   Object.keys(walletDetailsFromRedux).forEach((currency) => {
    merged[currency] = walletDetailsFromRedux[currency];
   });
  }

  return merged;
 }, [walletDetailsFromProfile, walletDetailsFromRedux]);

 // Build currencies array from walletDetails using CURRENCY_INFO
 const currencies = useMemo(() => {
  return Object.entries(CURRENCY)
   .map(([code, value]) => {
    const info = CURRENCY_INFO[value];
    if (!info) return null;

    const walletDetail = mergedWalletDetails[value];
    const balance = walletDetail?.totalBalance || 0;

    return {
     code: info.code,
     currencyValue: value,
     icon: IMAGES[info.iconKey],
     amount: formatCurrency(balance, {smallDecimals: 12}),
     rawAmount: balance,
    };
   })
   .filter(Boolean);
 }, [mergedWalletDetails]);

 const filteredCurrencies = useMemo(() => {
  if (!searchTerm.trim()) {
   return currencies;
  }
  const term = searchTerm.trim().toLowerCase();
  return currencies.filter(
   (currency) =>
    currency.code.toLowerCase().includes(term) ||
    currency.amount.toLowerCase().includes(term)
  );
 }, [searchTerm, currencies]);

 return (
  <StyledBalanceListContainer>
   <div className="search-bar">
    <input
     placeholder={t("wallet.searchCurrencies")} 
     value={searchTerm}
     onChange={(event) => setSearchTerm(event.target.value)}
    />
    <button type="button">
     <img
      loading="lazy"
      src={IMAGES.SearchIcon}
      width={16}
      height={16}
      alt="search"
     />
    </button>
   </div>

   <div className="currency-list">
    {filteredCurrencies.map((currency) => (
     <StyledBalanceRow key={currency.currencyValue}>
      <div className="token-info">
       <img loading="lazy" src={currency.icon} alt={currency.code} />
       <div className="token-details">
        <span className="token-code">{currency.code}</span>
       </div>
      </div>
      <div className="balance-info">
       <span className="amount">{isLoading ? "..." : currency.amount}</span>
      </div>
     </StyledBalanceRow>
    ))}
   </div>
  </StyledBalanceListContainer>
 );
};

export default CurrencyBalanceList;
