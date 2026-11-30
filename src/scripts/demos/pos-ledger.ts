import { initialSkus, ledgerTotals, maxQuantityPerSku, type Sku } from '../../data/pos';
import { formatRupiah } from '../../lib/format';
import { showToast } from '../../lib/toast';

export function initPosLedgerDemo(root: HTMLElement): void {
  const rows = root.querySelectorAll<HTMLElement>('[data-sku-row]');
  const resetButton = root.querySelector<HTMLButtonElement>('[data-pos-reset]');

  const output = {
    revenue: root.querySelector<HTMLElement>('[data-pos="revenue"]'),
    cash: root.querySelector<HTMLElement>('[data-pos="cash"]'),
    inventory: root.querySelector<HTMLElement>('[data-pos="inventory"]'),
    cogs: root.querySelector<HTMLElement>('[data-pos="cogs"]'),
    margin: root.querySelector<HTMLElement>('[data-pos="margin"]'),
  };

  let skus: Sku[] = initialSkus.map((sku) => ({ ...sku }));

  function render(): void {
    for (const row of rows) {
      const index = Number(row.dataset.index);
      const sku = skus[index];
      if (!sku) continue;

      const value = row.querySelector<HTMLElement>('[data-qty-value]');
      const dec = row.querySelector<HTMLButtonElement>('[data-qty="dec"]');
      const inc = row.querySelector<HTMLButtonElement>('[data-qty="inc"]');

      if (value) value.textContent = String(sku.qty);
      if (dec) dec.disabled = sku.qty <= 0;
      if (inc) inc.disabled = sku.qty >= maxQuantityPerSku;
    }

    const totals = ledgerTotals(skus);

    if (output.revenue) output.revenue.textContent = formatRupiah(totals.revenue);
    if (output.cash) output.cash.textContent = `+${formatRupiah(totals.revenue)}`;
    if (output.inventory) output.inventory.textContent = `-${formatRupiah(totals.cogs)}`;
    if (output.cogs) output.cogs.textContent = formatRupiah(totals.cogs);
    if (output.margin) output.margin.textContent = formatRupiah(totals.netProfit);
  }

  for (const row of rows) {
    const index = Number(row.dataset.index);

    row.addEventListener('click', (event) => {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>('[data-qty]');
      if (!button) return;

      const sku = skus[index];
      if (!sku) return;

      if (button.dataset.qty === 'inc') {
        sku.qty = Math.min(maxQuantityPerSku, sku.qty + 1);
      } else {
        sku.qty = Math.max(0, sku.qty - 1);
      }

      render();
    });
  }

  resetButton?.addEventListener('click', () => {
    skus = initialSkus.map((sku) => ({ ...sku }));
    render();
    showToast('Aloer POS ledger reset');
  });

  render();
}
