import { Web3Provider } from './components/providers/Web3Provider';
import WalletDashboard from './components/wallet/WalletDashboard';

export default function App() {
  // App entry point wires the wallet provider and dashboard UI.
  return (
    <Web3Provider>
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4">
        <WalletDashboard />
      </div>
    </Web3Provider>
  );
}