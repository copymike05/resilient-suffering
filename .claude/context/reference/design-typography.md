# Typography spec (from the mockup designer, 2026-12-22)

Received as-is from Claude Design. Implementation notes are at the bottom.

## Fonts and weights

| Font | Styles / weights | Used for |
|---|---|---|
| DM Serif Display | 400 regular + italic | h1–h3, book title, banner captions |
| Cormorant Garamond | italic 500, 600 | `.subtitle` (book subtitle), `blockquote` (endorsements) |
| Lora | 400, 500, italic 400 | body, inputs, selects, textareas |
| Montserrat | 500, 600 (uppercase) | nav links, `.label`, `.btn`, `button` |

Google Fonts URL (use this, along with the two preconnect links, in every page's `<head>`):
`https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Lora:ital,wght@0,400;0,500;1,400&family=Montserrat:wght@500;600&display=swap`

## Rules as given

```css
body, input, select, textarea {
  font-family: "Lora", Georgia, serif;
  font-size: 18px;
  line-height: 1.6;
}
h1, h2, h3 {
  font-family: "DM Serif Display", Georgia, serif;
  font-weight: 400;
}
.subtitle, blockquote {
  font-family: "Cormorant Garamond", Georgia, serif;
  font-style: italic;
  font-weight: 500;
}
nav a, .label, .btn, button {
  font-family: "Montserrat", Arial, sans-serif;
  font-weight: 600;
  text-transform: uppercase;
}
nav a        { font-size: 13px; letter-spacing: .14em; }
.label       { font-size: 12px; letter-spacing: .18em; }
.btn, button { font-size: 13px; letter-spacing: .12em; }
```

## Sizes

- Section headings: ~36px
- Book title: 52–56px
- Banner caption: ~36px (italic on Home)
- Book subtitle: ~34–36px

## Implementation notes

- Load from Google Fonts as specified. Decided 2026-12-22: the no-CDN rule in CLAUDE.md is for Shopify stores, not this static site.
- Convert px to rem (18px = 1.125rem, 36px = 2.25rem, 13px = 0.8125rem, 12px = 0.75rem) so text scales with the visitor's browser font-size setting, matching the existing CSS, which uses rem.
- Large sizes (book title, headings) need smaller values on phones; the mockup is desktop-only.
