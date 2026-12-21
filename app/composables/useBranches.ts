import branches from '~/data/mock/branches.json'

export function useBranches() {
  return useAsyncData<Branch[]>('branches', async () => branches as Branch[])
}
