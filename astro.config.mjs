import { defineConfig } from 'astro/config'
export default defineConfig({
  site:'https://skckenneth.github.io',
  base:'/gallery/',
  output:'static',
  trailingSlash:'always',
  build: { inlineStylesheets:'never' }
})
