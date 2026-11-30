/** Fixtures for the Aloer POS / double-entry ledger demo. */

export type Sku = {
  id: string;
  name: string;
  price: number;
  cogs: number;
  qty: number;
};

export const initialSkus: Sku[] = [
  { id: 'sku-kopi', name: 'Kopi Susu Gula Aren 250ml', price: 18000, cogs: 8000, qty: 1 },
  { id: 'sku-roti', name: 'Roti Bakar Cokelat Keju', price: 22000, cogs: 10000, qty: 1 },
  { id: 'sku-teh', name: 'Teh Tarik Dingin', price: 12000, cogs: 5000, qty: 1 },
  { id: 'sku-paket', name: 'Paket Sarapan Hemat', price: 32000, cogs: 15000, qty: 0 },
];

export const maxQuantityPerSku = 99;

export type LedgerTotals = {
  revenue: number;
  cogs: number;
  netProfit: number;
};

export function ledgerTotals(skus: Sku[]): LedgerTotals {
  let revenue = 0;
  let cogs = 0;

  for (const sku of skus) {
    revenue += sku.price * sku.qty;
    cogs += sku.cogs * sku.qty;
  }

  return { revenue, cogs, netProfit: revenue - cogs };
}
