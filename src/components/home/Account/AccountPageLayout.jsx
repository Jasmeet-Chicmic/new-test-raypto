import React from "react";
import AccountNavigation from "./Common/AccountNavigation/AccountNavigation";
import { StyleAccountLayout } from "./styles";

const AccountPageLayout = ({ children }) => {
  return (
    <>
    {/* <div className="profile-page container rounded-[12px] p-8 mt-8">Settings</div> */}
    <div className="profile-page container bg-[linear-gradient(90deg,rgba(87,142,74,0.05)_0%,rgba(123,130,122,0.05)_100%)] shadow-[0_4px_15px_rgba(0,0,0,0.25)] backdrop-blur-35px rounded-[12px] lg:p-8 p-4 mt-8">
      <StyleAccountLayout>
        <AccountNavigation />

        {children}
      </StyleAccountLayout>
    </div>
    </>
  );
};

export default AccountPageLayout;
