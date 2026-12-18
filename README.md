~# cnotsp — compound notice of the student's personality

Minimalist early-2000s digital band site built with **Astro + Tailwind CSS v4**. Single-screen front page with an on-demand clickable menu (`listen`, `watch`, `pictures`, `store`, `contact`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # -> dist/
```

## Customise

| What | Where |
| --- | --- |
| Band names, email, store URL, streaming/social links, embeds, gallery | `src/data/site.ts` |
| Colours & fonts (design tokens) | `@theme` block in `src/styles/global.css` |
| Artwork images | `public/images/band.jpg`, `collage.jpg`, `night.jpg` |
| EPK | replace `public/epk/cnotsp-epk.pdf` |
