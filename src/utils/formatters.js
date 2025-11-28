export const truncateAddress = (address, startLength = 6, endLength = 4) => {
  if (!address) return "";
  if (address.length <= startLength + endLength) return address;
  return `${address.slice(0, startLength)}...${address.slice(-endLength)}`;
};

export const formatNumber = (num, decimals = 2) => {
  if (num === null || num === undefined || isNaN(num)) return "0";
  
  const absNum = Math.abs(num);
  
  if (absNum >= 1e9) {
    return (num / 1e9).toFixed(decimals) + "B";
  }
  if (absNum >= 1e6) {
    return (num / 1e6).toFixed(decimals) + "M";
  }
  if (absNum >= 1e3) {
    return (num / 1e3).toFixed(decimals) + "K";
  }
  
  return num.toFixed(decimals);
};

export const formatCompactNumber = (num, maxDecimals = 8) => {
  if (num === null || num === undefined || isNaN(num)) return "0";
  
  const absNum = Math.abs(num);
  
  if (absNum >= 1e9) {
    return (num / 1e9).toFixed(2) + "B";
  }
  if (absNum >= 1e6) {
    return (num / 1e6).toFixed(2) + "M";
  }
  if (absNum >= 1e3) {
    return (num / 1e3).toFixed(2) + "K";
  }
  
  // For numbers less than 1000, show up to maxDecimals but remove trailing zeros
  const formatted = num.toFixed(maxDecimals);
  return formatted.replace(/\.?0+$/, "");
};
