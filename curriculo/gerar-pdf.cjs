// Gera public/curriculo.pdf a partir de curriculo/curriculo.html
// Uso (na pasta do projeto): node curriculo/gerar-pdf.cjs
const path = require('path')
const { chromium } = require('playwright')

;(async () => {
  const html = path.resolve(__dirname, 'curriculo.html')
  const out = path.resolve(__dirname, '..', 'public', 'curriculo.pdf')
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.goto('file://' + html, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true })
  await browser.close()
  console.log('PDF salvo em', out)
})()
