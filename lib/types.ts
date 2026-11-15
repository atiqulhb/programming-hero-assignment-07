export type Category = {
  id: string,
  slug: string,
  nameBn: string,
  icon: string
}

export type Product = {
  id: number,
  "slug": string,
  "nameBn": string,
  "category": string,
  "categoryNameBn": string,
  "categoryIcon": string
  "unit": string,
  "image": string
  "today": number,
  "yesterday": number,
  "lastWeek": number,
  "lastMonth": number,
  "change": ProductChange
  "markets": Market[]
}

export type Market = {
    "market": string,
      "division": string,
      "min": number,
      "max": number
}

export type PriceChangeDir = 'up' | 'down' | 'flat'

type ProductChange = {
  dir: PriceChangeDir
  pct: number
}

export type PriceChangeConfig = {
  textColor: string
  symbol: string
}
