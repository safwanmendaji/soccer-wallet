import { useCallback, useState } from 'react';
import { useSignMessage } from 'wagmi';

export const useWalletAuth = () => {
  const { signMessageAsync } = useSignMessage();
  const [signature, setSignature] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSigning, setIsSigning] = useState(false);

  const signIn = useCallback(async () => {
    setIsSigning(true);
    setError(null);
    setSignature(null);

    try {
      const nextSignature = await signMessageAsync({
        message: 'Sign in to JP Soccer',
      });
      setSignature(nextSignature);
      return nextSignature;
    } catch (caughtError) {
      const message = caughtError instanceof Error
        ? caughtError.message
        : 'Signature request failed.';
      setError(message);
      return null;
    } finally {
      setIsSigning(false);
    }
  }, [signMessageAsync]);

  return {
    signature,
    error,
    isSigning,
    signIn,
  };
};
