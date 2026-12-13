import { defineConfig } from 'vitest/config'

// Testuojama tik gryna logika (runų traukimas, nemokamo plano ribos, datos) – naršyklės aplinkos nereikia.
// Testai paleidžiami ir `npm run build` metu: nepraėjus testui, svetainė nepaskelbiama.
export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
})
