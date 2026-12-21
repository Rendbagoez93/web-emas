import awards from '~/data/mock/awards.json'

export function useAwards() {
  return useAsyncData<Award[]>('awards', async () => awards as Award[])
}
