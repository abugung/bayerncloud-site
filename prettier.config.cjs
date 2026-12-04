/* eslint-disable no-undef */
/** @type {import("prettier").Config} */
module.exports = {
  ...require('prettier-config-standard'),
  semi: true,
  printWidth: 140,
  singleQuote: true,
  pluginSearchDirs: [__dirname],
  plugins: [
    'prettier-plugin-astro',
    'prettier-plugin-tailwindcss'
  ],
  overrides: [
    {
      files: '*.astro',
      options: {
        parser: 'astro'
      }
    }
  ]
};
