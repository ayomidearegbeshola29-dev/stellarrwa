const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001'

export interface RWAAsset {
  id: string
  name: string
  symbol: string
  totalSupply: string
  contractId: string
  investorCount?: number
  createdAt: string
}

export interface Investor {
  address: string
  status: 'whitelisted' | 'blacklisted' | 'pending'
  jurisdiction: string
  addedAt: string
}

export async function getAssets(): Promise<RWAAsset[]> {
  const res = await fetch(`${BASE}/api/assets`)
  if (!res.ok) throw new Error('Failed to fetch assets')
  return res.json()
}

export async function getAsset(id: string): Promise<RWAAsset> {
  const res = await fetch(`${BASE}/api/assets/${id}`)
  if (!res.ok) throw new Error('Failed to fetch asset')
  return res.json()
}

export async function whitelistInvestor(
  assetId: string,
  address: string,
  jurisdiction: string
) {
  const res = await fetch(`${BASE}/api/assets/${assetId}/whitelist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ address, jurisdiction }),
  })
  if (!res.ok) throw new Error('Whitelist failed')
  return res.json()
}

export async function mintTokens(assetId: string, to: string, amount: string) {
  const res = await fetch(`${BASE}/api/assets/${assetId}/mint`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ to, amount }),
  })
  if (!res.ok) throw new Error('Mint failed')
  return res.json()
}

export async function createAsset(data: { name: string; symbol: string }) {
  const res = await fetch(`${BASE}/api/assets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error('Failed to create asset')
  return res.json()
}
