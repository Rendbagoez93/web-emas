export const PLACEHOLDER_PREFIX = '[CONTOH]'

/** True for mock text the client has not confirmed yet. */
export function isPlaceholder(value: string): boolean {
  return value.trimStart().startsWith(PLACEHOLDER_PREFIX)
}
