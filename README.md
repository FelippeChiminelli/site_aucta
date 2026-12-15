# Site Aucta (React + Vite)

Site de uma página da Aucta: CRM com IA para lojas de seminovos.

## Rodar no computador

```bash
npm install
npm run dev
```

## Gerar a versão para publicar

```bash
npm run build
```

O site pronto fica na pasta `dist/`. Na hospedagem (Vercel, Netlify, Hostinger etc.), use:

- Comando de build: `npm run build`
- Pasta de saída: `dist`

## Onde mudar o conteúdo

- `src/dados.js`: textos, lista de lojas clientes, bancos do módulo F&I, números e o WhatsApp.
- `src/components/`: uma parte do site por arquivo:
  - `Cabecalho.jsx`: menu do topo, com um atalho para cada seção (lista em `linksMenu`, no `dados.js`) e menu de celular
  - `Hero.jsx`: abertura, com o painel comercial de exemplo (os números ficam em `painelExemplo`, no `dados.js`)
  - `Clientes.jsx`: faixa com as lojas clientes
  - `ParaQuem.jsx`: dono, gerente e vendedor
  - `Recursos.jsx`: o que a Aucta faz
  - `Financiamento.jsx`: módulo F&I, com a simulação e os 12 bancos
  - `AgenteIA.jsx`: integração da Aucta com o agente de IA do cliente (textos em `agenteIA`, no `dados.js`)
  - `ComoFunciona.jsx`: os 3 passos e os números
  - `Contato.jsx`: chamada final, rodapé e botão flutuante do celular
  - `Icons.jsx`: os ícones do site
- `src/index.css`: cores e estilos. O laranja da marca é `--laranja: #FF4207`.

## Publicar no Easypanel

O projeto tem um `Dockerfile`: ele gera o site e serve a pasta `dist` com nginx na porta 80.

- Fonte: Git, repositório `https://github.com/FelippeChiminelli/site_aucta.git`, branch `main`, caminho `/`
- Build: Dockerfile (arquivo `Dockerfile`)
- Domínio: porta `80`

## Google (SEO)

- Domínio oficial: https://auctatech.com.br/
- `public/robots.txt` e `public/sitemap.xml`: arquivos que o Google lê. Ao mudar o conteúdo do site, atualize a data em `<lastmod>` no sitemap.
- `index.html`: título, descrição, endereço canônico, tags de compartilhamento e os dados da empresa (bloco `application/ld+json`).
- `public/og-image.png`: imagem que aparece ao compartilhar o link (1200×630).
- O `npm run build` gera o site com o conteúdo já escrito no HTML (`src/entry-server.jsx` + `prerender.js`), para o Google ler sem depender de JavaScript.
