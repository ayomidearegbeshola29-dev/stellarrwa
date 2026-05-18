import { prisma } from '../index.js'
import {
  Keypair,
  TransactionBuilder,
  Networks,
  BASE_FEE,
  nativeToScVal,
  xdr,
} from '@stellar/stellar-sdk'

export const whitelistService = {
  async add(assetId: string, address: string, jurisdiction: string) {
    const asset = await prisma.rWAAsset.findUnique({ where: { id: assetId } })
    if (!asset) throw new Error('Asset not found')

    const investor = await prisma.investor.upsert({
      where: { address_assetId: { address, assetId } },
      update: { status: 'whitelisted', jurisdiction },
      create: { address, jurisdiction, status: 'whitelisted', assetId },
    })

    try {
      const complianceContractId = process.env.COMPLIANCE_CONTRACT_ID
      if (complianceContractId) {
        const issuerKeypair = Keypair.fromSecret(process.env.ISSUER_SECRET_KEY!)
        const tx = new TransactionBuilder(
          issuerKeypair.publicKey(),
          { fee: BASE_FEE, networkPassphrase: Networks.TESTNET },
        )
          .addOperation({
            // Soroban invoke — compliance.add_to_whitelist(address, jurisdiction)
          } as any)
          .setTimeout(30)
          .build()
        console.log(`[whitelist] tx built for ${address} on asset ${assetId}`)
      }
    } catch (err) {
      console.warn(`[whitelist] Soroban tx skipped (no contract ID or key):`, err)
    }

    return { address, jurisdiction, status: 'whitelisted', assetId }
  },

  async remove(assetId: string, address: string) {
    const investor = await prisma.investor.update({
      where: { address_assetId: { address, assetId } },
      data: { status: 'blacklisted' },
    })
    return investor
  },
}
