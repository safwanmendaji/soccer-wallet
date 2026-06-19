import { useEffect, useMemo } from 'react';
import { useAccount, useDisconnect, useConnect } from 'wagmi';

export const useWalletConnection = () => {
  const { address, isConnected, chainId, status } = useAccount();
  const { disconnect } = useDisconnect();
  const { connectAsync, connectors } = useConnect();

  const currentChain = useMemo(() => {
    if (typeof chainId !== 'number') return null;
    return chainId;
  }, [chainId]);

  useEffect(() => {
    if (!isConnected) return;
  }, [isConnected]);

  return {
    address,
    isConnected,
    status,
    chainId: currentChain,
    disconnect,
    connectAsync,
    connectors,
  };
};
