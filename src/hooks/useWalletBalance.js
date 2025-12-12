import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { updateCurrencyBalance } from "../store/slices/walletSlice";
import useSocket from "../context/SocketContext";
import { SOCKET_EVENTS } from "../constants/constants";

/**
 * Custom hook to listen for wallet balance updates via socket
 * and sync with Redux store for real-time balance updates
 * 
 * Now supports multi-currency wallets - updates only the specific currency from the event
 * 
 * @returns {Object} Current wallet details from Redux store (object with currency IDs as keys)
 */
const useWalletBalance = () => {
  const dispatch = useAppDispatch();
  const { socket } = useSocket();
  const walletDetails = useAppSelector((state) => state.wallet.walletDetails);

  useEffect(() => {
    if (!socket) return;

    const handleWalletUpdated = (payload) => {
      const { currency, totalBalance, withdrawableBalance, nonWithdrawableBalance } = payload || {};
      
      // Only update the specific currency that was changed
      if (currency) {
        dispatch(updateCurrencyBalance({
          currency,
          totalBalance,
          withdrawableBalance,
          nonWithdrawableBalance,
        }));
      }
    };

    socket.on(SOCKET_EVENTS.WALLET_UPDATED, handleWalletUpdated);

    return () => {
      socket.off(SOCKET_EVENTS.WALLET_UPDATED, handleWalletUpdated);
    };
  }, [socket, dispatch]);

  return walletDetails;
};

export default useWalletBalance;
