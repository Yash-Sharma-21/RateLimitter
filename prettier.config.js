@'
export default {
  semi: true,
  singleQuote: true,
  trailingComma: "all",
  printWidth: 90,
};
'@ | Set-Content -Path prettier.config.js -Encoding UTF8