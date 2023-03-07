module.exports = {
  env: {
    es2021: true,
    node: true
  },
  extends: [
    'standard-with-typescript',
  ],
  overrides: [
  ],
  parserOptions: {
    project: './tsconfig.json',
    ecmaVersion: '13',
    sourceType: 'module'
  },
  plugins: [
    'no-loops'
  ],
  rules: {
    'no-console': 1, // error
    'no-unused-vars': 2, // error
    'no-loops/no-loops': 2, // error
    '@typescript-eslint/no-extraneous-class': 0, // allow
    '@typescript-eslint/restrict-template-expressions': 0 // allow
  }
}
