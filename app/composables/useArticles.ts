import articles from '~/data/mock/articles.json'

export function useArticles() {
  const { data, status, error, refresh } = useAsyncData<ArticleSummary[]>(
    'articles',
    async () => articles as ArticleSummary[],
  )

  /** Newest first, at most `count` items. */
  function latest(count = 3): ArticleSummary[] {
    return [...(data.value ?? [])]
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
      .slice(0, count)
  }

  return { data, status, error, refresh, latest }
}
