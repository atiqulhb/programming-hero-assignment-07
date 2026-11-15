import type { PriceChangeDir, PriceChangeConfig } from '@/lib/types'

export const unitToBn: Record<string, string> = {
    kg: "কেজি",
    litre: "লিটার",
    dozen: "ডজন",
    piece: "পিস"
}

export const priceChange: Record<PriceChangeDir, PriceChangeConfig> = {
  up: {
    textColor: 'text-error',
    symbol: '▲'
  },
   down: {
    textColor: 'text-success',
    symbol: '▼'
  },
  flat: {
    textColor: 'text-base-content',
    symbol: '─'
  }
}