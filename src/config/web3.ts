import { defaultWagmiConfig } from '@web3modal/wagmi/react/config';
import { mainnet, sepolia } from 'viem/chains';
import { createStorage } from 'wagmi';

// WalletConnect project ID for modal initialization.
export const projectId = '48e6212d444ceff3a1751a7d2e18f0cb';

export const metadata = {
  name: 'JP Soccer',
  description: 'Soccer Platform Wallet Integration',
  url: 'https://jpsoccer.com',
  icons: ['https://avatars.githubusercontent.com/u/37784886'],
};

export const chains = [mainnet, sepolia] as const;

export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  auth: {
    email: false,
  },
  storage: createStorage({
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  }),
});
