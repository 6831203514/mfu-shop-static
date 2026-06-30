# Mae Fah Luang School Shop

A small static storefront for Mae Fah Luang University students &mdash; uniforms,
textbooks, stationery and sports gear. Built with plain HTML, CSS and
JavaScript so it runs anywhere with no build step.

## Run it

Just open `index.html` in a browser, or serve the folder with any static
server, for example:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploy on GitHub Pages

1. Push the contents of this folder to a GitHub repository.
2. In **Settings &rarr; Pages**, pick the branch and `/root` as the source.
3. GitHub serves the site at `https://<user>.github.io/<repo>/`.

## Project layout

```
.
├── index.html          # markup and page structure
├── css/
│   ├── base.css        # tokens, reset, typography
│   ├── layout.css      # header, hero, catalog, footer
│   └── components.css  # buttons, cards, drawer, toast
└── js/
    ├── data.js         # product catalog
    ├── cart.js         # cart store with localStorage
    └── app.js          # rendering and UI wiring
```

Product photos come from [Unsplash](https://unsplash.com) and are free to
use under the Unsplash License.
