import React, {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {toast} from "react-toastify";
import {useNavigate, useSearchParams} from "react-router-dom";
import styled from "styled-components";
import {useVerifyEmailMutation} from "../../../store/api/userApi";
import {ROUTE_CONSTANTS} from "../../../constants/routes.constants";

const VerifyEmailContainer = styled.div`
 display: flex;
 flex-direction: column;
 align-items: center;
 justify-content: center;
 min-height: 60vh;
 padding: 2rem;
 text-align: center;

 .verify-card {
  background: linear-gradient(
   90deg,
   rgba(87, 142, 74, 0.15) 0%,
   rgba(123, 130, 122, 0.15) 100%
  );
  border: 1px solid #355421;
  box-shadow: 0px 4px 15px rgba(0, 0, 0, 0.25);
  border-radius: 10px;
  padding: 2.5rem;
  max-width: 480px;
  width: 100%;
 }

 .icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
 }

 .icon-success {
  color: #7ac753;
 }

 .icon-error {
  color: #dc3545;
 }

 .icon-loading {
  color: #ffc107;
  animation: pulse 1.5s ease-in-out infinite;
 }

 @keyframes pulse {
  0%,
  100% {
   opacity: 1;
  }
  50% {
   opacity: 0.5;
  }
 }

 h1 {
  color: #7ac753;
  font-size: 1.75rem;
  font-weight: 600;
  margin-bottom: 1rem;
 }

 p {
  color: #97b588;
  font-size: 1rem;
  font-weight: 500;
  margin-bottom: 1.5rem;
  line-height: 1.6;
 }

 .btn-primary {
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  transition: all 0.1s ease 0s;
  appearance: none;
  border: none;
  cursor: pointer;
  user-select: none;
  height: 40px;
  padding: 0px 20px;
  background: linear-gradient(180deg, #3b9b00 3.17%, #9ef837 100%);
  box-shadow: 0px 0px 6px rgba(132, 23, 201, 0.25), inset 0px 2px 4px #c9ffb1,
   inset 0px -4px 0px #48ae25;
  border-radius: 6px;
  font-style: normal;
  font-weight: 600;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  color: #ffffff;
  text-shadow: 0px 1.62069px 2.43103px rgba(45, 114, 13, 0.6);
  margin: 0 auto;

  &:not(:disabled) {
   &:hover {
    filter: brightness(110%);
   }
  }

  &:disabled {
   opacity: 0.5;
   cursor: default;
  }
 }
`;

const VerifyEmail = () => {
 const {t} = useTranslation();
 const navigate = useNavigate();
 const [searchParams] = useSearchParams();
 const [verifyEmail, {isLoading}] = useVerifyEmailMutation();
 const [status, setStatus] = useState("loading"); // loading, success, error

 useEffect(() => {
  const token = searchParams.get("token");

  const handleVerifyEmail = async () => {
   if (!token) {
    setStatus("error");
    toast.error(t("account.settings.verifyEmail.noToken"));
    return;
   }

   try {
    await verifyEmail({token}).unwrap();
    setStatus("success");
    toast.success(t("account.settings.verifyEmail.successToast"));
   } catch (error) {
    setStatus("error");
    const errorMessage =
     error?.data?.message || t("account.settings.verifyEmail.errorToast");
    toast.error(errorMessage);
   }
  };

  handleVerifyEmail();
 }, [verifyEmail, t, searchParams]);

 const handleGoToSettings = () => {
  navigate(ROUTE_CONSTANTS.ACCOUNT_SETTINGS);
 };

 const handleGoHome = () => {
  navigate(ROUTE_CONSTANTS.HOME);
 };

 const renderContent = () => {
  if (status === "loading" || isLoading) {
   return (
    <>
     <div className="icon icon-loading">⏳</div>
     <h1>{t("account.settings.verifyEmail.verifying")}</h1>
     <p>{t("account.settings.verifyEmail.pleaseWait")}</p>
    </>
   );
  }

  if (status === "success") {
   return (
    <>
     <div className="icon icon-success">✓</div>
     <h1>{t("account.settings.verifyEmail.successTitle")}</h1>
     <p>{t("account.settings.verifyEmail.successMessage")}</p>
     <button className="btn-primary" onClick={handleGoToSettings}>
      {t("account.settings.verifyEmail.goToSettings")}
     </button>
    </>
   );
  }

  return (
   <>
    <div className="icon icon-error">✗</div>
    <h1>{t("account.settings.verifyEmail.errorTitle")}</h1>
    <p>{t("account.settings.verifyEmail.errorMessage")}</p>
    <button className="btn-primary" onClick={handleGoHome}>
     {t("account.settings.verifyEmail.goHome")}
    </button>
   </>
  );
 };

 return (
  <VerifyEmailContainer>
   <div className="verify-card">{renderContent()}</div>
  </VerifyEmailContainer>
 );
};

export default VerifyEmail;
