export default [
  {
    files: ['src/**/*.js', 'tests/**/*.js'],
    rules: {
      'no-debugger': 'error',
      'no-duplicate-imports': 'error',
      'no-undef': 'error',
      'no-unused-vars': 'error',
      'eqeqeq': ['error', 'always'],
    },
  },
];
