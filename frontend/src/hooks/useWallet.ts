import { useState } from 'react'

declare global {
  interface Window {
    freighter?: {
      getPublicKey(): Promise<string>
      signTransaction(xdr: string, opts: { network: string }): Promise<string>
    }
  }
}

/**
 * useWallet — Freighter browser extension integration.
 * Provides wallet connect, address, and transaction signing.
 */
export function useWallet() {
  const [address, setAddress] = useState<string | null>(null)

  const connect = async () => {
    if (!window.freighter) {
      alert('Please install the Freighter wallet extension')
      return
    }
    const pk = await window.freighter.getPublicKey()
    setAddress(pk)
  }

  const signTransaction = async (xdr: string, network = 'testnet') => {
    if (!window.freighter) throw new Error('Freighter not connected')
    return window.freighter.signTransaction(xdr, { network })
  }

  return { address, connected: !!address, connect, signTransaction }
}
