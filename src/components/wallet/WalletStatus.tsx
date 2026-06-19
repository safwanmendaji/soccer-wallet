import { AlertTriangle, CheckCircle2 } from 'lucide-react';

interface WalletStatusProps {
  isUnsupportedNetwork: boolean;
  isConnected: boolean;
}

export function WalletStatus({ isUnsupportedNetwork, isConnected }: WalletStatusProps) {
  if (isUnsupportedNetwork) {
    return (
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-red-500/50 bg-red-950/50 p-3 text-sm text-red-400">
        <AlertTriangle className="h-5 w-5 shrink-0" />
        <span>Unsupported network detected. Please switch to Mainnet or Sepolia.</span>
      </div>
    );
  }

  if (isConnected) {
    return (
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-950/30 p-3 text-sm text-emerald-400">
        <CheckCircle2 className="h-5 w-5 shrink-0" />
        <span>Wallet connected and ready.</span>
      </div>
    );
  }

  return null;
}
