import { useChainId, useAccount, useDisconnect } from 'wagmi';
import { useWeb3Modal } from '@web3modal/wagmi/react';
import { LogOut, Wallet } from 'lucide-react';
import { chains } from '../../config/web3';
import { useWalletAuth } from '../../hooks/useWalletAuth';
import { WalletConnectCard } from './WalletConnectCard';
import { WalletDetails } from './WalletDetails';
import { WalletStatus } from './WalletStatus';

export default function WalletDashboard() {
  const { open } = useWeb3Modal();
  const { address, isConnected, isConnecting } = useAccount();
  const { disconnect } = useDisconnect();
  const chainId = useChainId();
  const { signature, error: signingError, isSigning, signIn } = useWalletAuth();

  const currentChain = chains.find((chain) => chain.id === chainId);
  const isUnsupportedNetwork = !currentChain && isConnected;

  const handleSignMessage = async () => {
    await signIn();
  };

  return (
    <div className="max-w-md w-full my-10 rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
      <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-white">
        <Wallet className="text-blue-500" />
        JP Soccer Wallet Connection
      </h2>

      <WalletStatus
        isUnsupportedNetwork={isUnsupportedNetwork}
        isConnected={isConnected}
      />

      {!isConnected ? (
        <WalletConnectCard isConnecting={isConnecting} onConnect={() => open()} />
      ) : (
        <>
          <WalletDetails
            address={address}
            chainName={currentChain?.name}
            signature={signature}
            signingError={signingError}
            isSigning={isSigning}
            onSignMessage={handleSignMessage}
          />

          <button
            onClick={() => disconnect()}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600/10 px-4 py-2.5 text-sm font-medium text-rose-400 transition hover:bg-rose-600/20"
          >
            <LogOut className="h-4 w-4" />
            Disconnect Wallet
          </button>
        </>
      )}
    </div>
  );
}
