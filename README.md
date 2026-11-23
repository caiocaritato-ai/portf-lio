# My Creative System — portfólio de Caio Caritato

**No ar:** https://portf-lio-cyan.vercel.app

Portfólio interativo inspirado nos menus de consoles portáteis/de mesa.
Feito com React + TypeScript + Vite, sem bibliotecas de UI.

## Rodar no computador

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a versão final em /dist
npm run preview    # testa a versão final
```

## Onde editar cada coisa

| O quê | Onde |
|---|---|
| Nome, textos da home e do "Sobre mim", ferramentas, idiomas, formação, contatos, currículo | `src/data/profile.ts` |
| Projetos (textos, capas, peças, créditos, ferramentas, ano) | `src/data/projects.ts` |
| Imagens soltas da Galeria (estudos, testes) | array `extras` em `src/pages/Gallery.tsx` |
| Esconder os avisos "A preencher" antes de publicar | `SHOW_PENDING_HINTS = false` em `src/data/config.ts` |
| Nome do sistema na barra superior | `SYSTEM_NAME` em `src/data/config.ts` |

### Imagens

```
public/images/profile/profile-photo.webp   ← foto real (página Sobre mim)
public/images/profile/mii-avatar.png       ← (opcional) seu avatar próprio
public/images/projects/<slug>/...          ← capa e peças de cada projeto
public/curriculo.pdf                       ← currículo em PDF
```

As imagens atuais foram **extraídas do portfólio em PDF** e são provisórias.
Para trocar: substitua o arquivo mantendo o mesmo nome, ou aponte o novo caminho em `projects.ts`.
Prefira `.webp` ou `.jpg` com até ~1800 px de largura.

- **Avatar:** enquanto `avatarImage` for `null` em `profile.ts`, o site usa o avatar vetorial de `src/components/MiiAvatar.tsx`.
  Salve sua arte em `public/images/profile/mii-avatar.png` e troque para `'/images/profile/mii-avatar.png'`.
- **Currículo:** salve em `public/curriculo.pdf` e troque `resumePdf: null` por `resumePdf: '/curriculo.pdf'`.
- **LinkedIn / Behance:** preencha as URLs em `profile.contact`.

### Adicionar um projeto novo

1. Crie `public/images/projects/novo-projeto/` com as imagens.
2. Em `src/data/projects.ts`, copie um objeto existente, mude o `slug` e os campos.
3. Pronto: ele aparece no carrossel, na Biblioteca, na Galeria e no Currículo.

## Publicar

Funciona em Vercel ou Netlify (gratuitos). Os arquivos `vercel.json` e `public/_redirects`
já fazem os endereços como `/projetos/heineken` funcionarem ao recarregar a página.
