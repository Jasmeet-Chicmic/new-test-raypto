import React from "react";
import {useTranslation} from "react-i18next";

//assets
import {ReactComponent as MONEY} from "../../../../assets/images/Frame (53).svg?react";
import AccountPageTitle from "../Common/AccountPageTitle";
import {StyleProfile} from "../Profile/styles";
import CurrencyBalanceList from "./CurrencyBalanceList";

const BalancesPage = () => {
 const {t} = useTranslation();

 return (
  <StyleProfile>
   <AccountPageTitle icon={MONEY} title={t("account.balances.title")} />

   <div className="section-container">
    <div className="title-container">
     <h3 className="section-title" style={{margin: "0"}}>
      {t("account.balances.title")}
     </h3>
    </div>

    <CurrencyBalanceList />
   </div>
  </StyleProfile>
 );
};

export default BalancesPage;
