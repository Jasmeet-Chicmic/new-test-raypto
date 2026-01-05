import React, { useMemo } from "react";
import IMAGES from "../../../assets/images";
import { useAppKitAccount } from "@reown/appkit/react";
import { useAppSelector } from "../../../store/hooks";
import { truncateAddress } from "../../../utils/formatters";
import { useTranslation } from "react-i18next";
import PropTypes from "prop-types";
const clampProgress = (value) => {
  if (Number.isNaN(value)) {
    return 0;
  }
  if (value > 1) {
    return 1;
  }
  if (value < 0) {
    return 0;
  }
  return value;
};



const VipProgress = ({
  profileName: profileNameProp = "",
  currentTier = "Platinum IV",
  nextTier = "Platinum V",
  progress = 0.5944,
}) => {
  const { t } = useTranslation();
  const { address } = useAppKitAccount();
  const fallbackAddress =
    address && address.length > 10 ? truncateAddress(address) : address;

  const walletProfile = useAppSelector((state) => {
    if (!address) return null;
    return state.wallet?.profiles?.[address.toLowerCase()] ?? null;
  });


  const storedProfileName = walletProfile?.name?.trim();

  const displayName = useMemo(() => {
    if (profileNameProp?.trim()) return profileNameProp.trim();
    if (storedProfileName) return storedProfileName;
    return fallbackAddress ?? "Player";
  }, [fallbackAddress, profileNameProp, storedProfileName]);

  const progressPercent = clampProgress(progress) * 100;

  return (
    <section className="w-full rounded-[6px] border border-[#1f3c24] p-4 bg-[linear-gradient(90deg,#232C21_0%,#2A4127_49.52%,#2D4D2A_79.28%,#2C4434_100%)] shadow-[0px_10px_40px_rgba(0,0,0,0.35)]">
      <div className="flex flex-col gap-4 text-sm text-[#d2f0d2] lg:flex-row lg:items-center lg:gap-6">
        <div className="flex flex-1 items-center justify-between gap-4 flex-col sm:flex-row relative">
          <div className="flex gap-3 w-full sm:w-auto justify-between sm:justify-normal">
            {/* <div className="flex justify-start items-center gap-2 sm:gap-3">
              <img loading="lazy" src={IMAGES.starIcon} alt="star" className="w-5 h-5" />
              <span className="text-[15px] font-semibold text-[#97B588]">{displayName}</span>
            </div> */}
            <div className="rounded-[6px] border border-[#365836] bg-[linear-gradient(90deg,#232C21_0%,#2A4127_49.52%,#2D4D2A_79.28%,#2C4434_100%)] px-2 py-2 font-semibold text-white text-[13px] flex items-center gap-2 md:px-4 md:py-2">
              {t('vipProgress.title')}
            </div>
          </div>

          <div className="flex-1 flex-col gap-2 w-full">
            <div className="mb-3 flex items-center justify-between text-xs font-semibold tracking-wide text-[#9fb89f]">
              <span className="flex items-center gap-2 ">
                <img loading="lazy" src={IMAGES.starIcon} alt="current tier" className="w-4 h-4" />
                {currentTier}
              </span>
              <span className="flex items-center gap-2 normal-case">
                <img loading="lazy" src={IMAGES.starIcon} alt="next tier" className="w-4 h-4" />
                {nextTier}
              </span>
            </div>
            <div className="h-3 rounded-full bg-[#233526]">
              <div
                className="h-full rounded-full bg-[linear-gradient(180deg,#3B9B00_3.17%,#9EF837_100%)] shadow-[0_0_6px_rgba(132,23,201,0.25),inset_0_2px_4px_#C9FFB1,inset_0_-2px_0px_#48AE25]  transition-[width] duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex gap-2 items-center justfy-end sm:mt-5 total-percentage absolute right-0 top-[10px] sm:static">
            <span className="text-base font-semibold text-[#97B588] normal-case">{progressPercent.toFixed(2)}%</span>
            <img loading="lazy" src={IMAGES.exclamationIcon} alt="exclamation" className="w-5 h-5" />
            {/* <StarIcon className="text-[#53c321]" /> */}
          </div>
        </div>
      </div>
    </section>
  );
};

VipProgress.propTypes = {
    profileName: PropTypes.string,
    currentTier: PropTypes.string,
    nextTier: PropTypes.string,
    progress: PropTypes.number,
};
export default VipProgress;

