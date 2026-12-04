export default [
  {
    ignores: [
      'node_modules/**',
      'dist/**',
      'dist-ssr/**',
      'coverage/**',
      '.vite/**',
      'private/**',
      'evidence/**',
      'coursework/**',
    ],
  },
  {
    files: ['**/*.{js,jsx}'],

    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        document: 'readonly',
        window: 'readonly',
        console: 'readonly',
      },
    },

    rules: {
      'no-undef': 'error',
      'no-unused-vars': 'error',
      'no-unreachable': 'error',
      'no-debugger': 'error',
      'no-dupe-keys': 'error',
      'no-redeclare': 'error',
      'eqeqeq': ['error', 'always'],
      'prefer-const': 'error',
    },
  },
]
