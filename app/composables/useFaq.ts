import faq from '~/data/mock/faq.json'

export function useFaq() {
  return useAsyncData<FaqItem[]>('faq', async () => faq as FaqItem[])
}
