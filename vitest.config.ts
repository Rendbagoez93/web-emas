import { defineConfig } from 'vitest/config'

// Unit tests cover pure TypeScript in shared/ and app/utils/ only.
// Import the code under test explicitly: Nuxt auto-imports are not available here.
export default defineConfig({
  test: {
    include: ['tests/unit/**/*.test.ts'],
    environment: 'node',
  },
})
