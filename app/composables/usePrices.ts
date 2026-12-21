import prices from '~/data/mock/prices.json'

/** Single price snapshot shared by the home grid, /harga-emas and the calculator. */
export function usePrices() {
  return useAsyncData<PriceSnapshot>('prices', async () => prices as PriceSnapshot)
}
