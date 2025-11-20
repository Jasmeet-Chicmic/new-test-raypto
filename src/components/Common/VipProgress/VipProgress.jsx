import React, { useMemo } from "react";
import IMAGES from "../../../assets/images";
import { useAppKitAccount } from "@reown/appkit/react";
import { useAppSelector } from "../../../store/hooks";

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
  const { address, isConnected } = useAppKitAccount();
  const fallbackAddress =
    address && address.length > 10 ? `${address.slice(0, 6)}...${address.slice(-4)}` : address;

  const walletProfile = useAppSelector((state) => {
    if (!address) return null;
    return state.wallet?.profiles?.[address.toLowerCase()] ?? null;
  });

  if (!isConnected || !address) {
    return null;
  }

  const storedProfileName = walletProfile?.name?.trim();

  const displayName = useMemo(() => {
    if (profileNameProp?.trim()) return profileNameProp.trim();
    if (storedProfileName) return storedProfileName;
    return fallbackAddress ?? "Player";
  }, [fallbackAddress, profileNameProp, storedProfileName]);

  const progressPercent = clampProgress(progress) * 100;

  return (
    <section className="w-full rounded-[24px] border border-[#1f3c24] bg-gradient-to-r from-[#122712] to-[#132d19] p-4 text-white shadow-[0px_10px_40px_rgba(0,0,0,0.35)]">
      <div className="flex flex-col gap-4 text-sm text-[#d2f0d2] lg:flex-row lg:items-center lg:gap-6">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          <img src={IMAGES.starIcon} alt="star" className="w-5 h-5" />

          <span className="text-base font-semibold text-white">{displayName}</span>

          <span className="rounded-full border border-[#365836] bg-[#18351c] px-4 py-1 font-semibold text-white">
            Your VIP Progress
          </span>

          <div className="min-w-[220px] flex-1">
            <div className="mb-1 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-[#9fb89f]">
              <span className="flex items-center gap-2">
                <img src={IMAGES.starIcon} alt="current tier" className="w-4 h-4" />
                {currentTier}
              </span>
              <span className="flex items-center gap-2">
                <img src={IMAGES.starIcon} alt="next tier" className="w-4 h-4" />
                {nextTier}
              </span>
            </div>
            <div className="h-3 rounded-full bg-[#1b331f]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#7eff58] via-[#7bfd3e] to-[#53c321] shadow-[0px_0px_10px_rgba(83,195,33,0.55)] transition-[width] duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <span className="text-base font-semibold text-[#e2ffe2]">{progressPercent.toFixed(2)}%</span>
          <img src={IMAGES.exclamationIcon} alt="exclamation" className="w-5 h-5" />
          {/* <StarIcon className="text-[#53c321]" /> */}
        </div>
      </div>
    </section>
  );
};

export default VipProgress;

