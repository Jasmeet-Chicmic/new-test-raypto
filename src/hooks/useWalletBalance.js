import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setWalletBalance } from "../store/slices/walletSlice";
import useSocket from "../context/SocketContext";
import { SOCKET_EVENTS } from "../constants/constants";

/**
 * Custom hook to listen for wallet balance updates via socket
 * and sync with Redux store for real-time balance updates
 * 
 * @returns {Object} Current wallet balance from Redux store
 */
const useWalletBalance = () => {
  const dispatch = useAppDispatch();
  const { socket } = useSocket();
  const balance = useAppSelector((state) => state.wallet.balance);

  useEffect(() => {
    if (!socket) return;

    const handleWalletUpdated = (payload) => {
      const { totalBalance, withdrawableBalance, nonWithdrawableBalance } = payload || {};
      
      dispatch(setWalletBalance({
        totalBalance,
        withdrawableBalance,
        nonWithdrawableBalance,
      }));
    };

    socket.on(SOCKET_EVENTS.WALLET_UPDATED, handleWalletUpdated);

    return () => {
      socket.off(SOCKET_EVENTS.WALLET_UPDATED, handleWalletUpdated);
    };
  }, [socket, dispatch]);

  return balance;
};

export default useWalletBalance;
