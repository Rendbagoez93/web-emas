import home from '~/data/mock/home.json'

export function useHomeContent() {
  return useAsyncData<HomeContent>('home-content', async () => home as HomeContent)
}
