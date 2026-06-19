import { CheckCircle, ShieldCheck } from 'lucide-react';
import { formatAddress } from '../../utils/address';

interface WalletDetailsProps {
  address?: string;
  chainName?: string;
  signature?: string | null;
  signingError?: string | null;
  isSigning: boolean;
  onSignMessage: () => void;
}

export function WalletDetails({
  address,
  chainName,
  signature,
  signingError,
  isSigning,
  onSignMessage,
}: WalletDetailsProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-950 p-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Status</span>
          <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
            Connected
          </span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Address</span>
          <span className="font-mono text-slate-200">{formatAddress(address)}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-400">Network</span>
          <span className="font-medium text-slate-200">{chainName || 'Unknown Network'}</span>
        </div>
      </div>

      <div className="space-y-4 border-t border-slate-800 pt-5">
        <h3 className="flex items-center gap-1.5 text-sm font-semibold text-slate-300">
          <ShieldCheck className="h-4 w-4 text-blue-500" />
          Message Verification
        </h3>

        <button
          onClick={onSignMessage}
          disabled={isSigning}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700 disabled:bg-slate-800/50"
        >
          {isSigning ? 'Signing...' : 'Sign Auth Message'}
        </button>

        {signature && (
          <div className="space-y-1 rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-3">
            <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400">
              <CheckCircle className="h-3.5 w-3.5" />
              Message Signed Successfully
            </div>
            <p className="break-all rounded border border-slate-900 bg-slate-950 p-2 font-mono text-[10px] text-slate-400">
              {signature}
            </p>
          </div>
        )}

        {signingError && (
          <p className="rounded-lg border border-red-900/50 bg-red-950/20 p-2.5 text-xs text-red-400">
            {signingError}
          </p>
        )}
      </div>
    </div>
  );
}
