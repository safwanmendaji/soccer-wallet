interface WalletConnectCardProps {
  isConnecting: boolean;
  onConnect: () => void;
}

export function WalletConnectCard({ isConnecting, onConnect }: WalletConnectCardProps) {
  return (
    <div className="py-6 text-center">
      <p className="mb-6 text-sm text-slate-400">
        Connect your wallet to securely verify your identity on JP Soccer.
      </p>
      <button
        onClick={onConnect}
        disabled={isConnecting}
        className="w-full rounded-xl bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-500 disabled:bg-blue-800"
      >
        {isConnecting ? 'Connecting...' : 'Connect Wallet'}
      </button>
    </div>
  );
}
