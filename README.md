# Portfólio — Byte

React + TypeScript + Vite.

## Rodar

```
npm install
npm run dev
```

## Publicar

```
npm run build
```

Sobe a pasta `dist` (GitHub Pages, Vercel ou Hostinger).

## Editar conteúdo

Tudo fica em `src/data`, sem mexer nos componentes:

- `profile.ts`: nome, frase, redes sociais
- `works.ts`: áreas e trabalhos (`thumbnail` e `video` aceitam caminho em `public/`, ex. `/works/combat.mp4`)
- `pricing.ts`: preços (`price: null` mostra "Sob consulta")
- `tech.ts`: ícones das linguagens
