// Gera dist-artifact/page.html: a página usada na prévia publicada no claude.ai.
// A hospedagem da prévia já adiciona <html>, <head> e <body>, então aqui vai só o conteúdo.
import { readdirSync, writeFileSync } from 'node:fs'

const dir = 'dist-artifact'
const assets = readdirSync(`${dir}/assets`)
const js = assets.find((f) => f.endsWith('.js'))
const css = assets.find((f) => f.endsWith('.css'))
if (!js || !css) throw new Error('Rode o build da prévia antes: assets não encontrados')

const html = `<title>Caio Caritato — Portfólio</title>
<meta name="description" content="Portfólio de Caio Caritato, estudante de Publicidade e Propaganda na ESPM Rio.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="./assets/${css}">
<div id="root"></div>
<script type="module" src="./assets/${js}"></script>
`
writeFileSync(`${dir}/page.html`, html)
console.log(`page.html gerado (${js}, ${css})`)
