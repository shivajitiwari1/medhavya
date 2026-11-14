import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const eslintConfig = [
  ...nextVitals,
  ...nextTs,
  {
    // Several components synchronise browser-only state (theme, restored chat,
    // query-string prefill) after hydration. That is intentional and safe, but
    // the new React Compiler lint rule flags it as a cascading render.
    rules: {
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'next-env.d.ts',
      'test-recordings/**',
    ],
  },
]

export default eslintConfig
