import store from '~/data/mock/store.json'

export function useStoreInfo() {
  return useAsyncData<StoreInfo>('store-info', async () => store as StoreInfo)
}
