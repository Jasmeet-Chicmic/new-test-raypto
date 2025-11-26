const STORAGE_KEY = "wallet_profile_skipped";

const readSkippedWallets = () => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
  } catch (error) {
    console.error("Failed to read wallet profile skipped list", error);
    return [];
  }
};

const writeSkippedWallets = (wallets) => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wallets));
  } catch (error) {
    console.error("Failed to persist wallet profile skipped list", error);
  }
};

export const isWalletProfileSkipped = (walletAddress) => {
  if (!walletAddress) return false;
  const skippedWallets = readSkippedWallets();
  return skippedWallets.includes(walletAddress.toLowerCase());
};

export const markWalletProfileAsSkipped = (walletAddress) => {
  if (!walletAddress) return;
  const skippedWallets = readSkippedWallets();
  const normalizedAddress = walletAddress.toLowerCase();
  if (!skippedWallets.includes(normalizedAddress)) {
    skippedWallets.push(normalizedAddress);
    writeSkippedWallets(skippedWallets);
  }
};

export const unmarkWalletProfileSkipped = (walletAddress) => {
  if (!walletAddress) return;
  const skippedWallets = readSkippedWallets();
  const normalizedAddress = walletAddress.toLowerCase();
  const nextWallets = skippedWallets.filter((address) => address !== normalizedAddress);
  writeSkippedWallets(nextWallets);
};


