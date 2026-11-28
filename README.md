# CalmDocs

> A calm and minimal one-page HTML documentation and knowledge-base template for software projects, CLI tools, and APIs.

![CalmDocs cover](preview/calmdocs-cover.png)

[Live Demo](https://awekhstudio.github.io/calmdocs/) · [Repository](https://github.com/awekhstudio/calmdocs)

## Overview

CalmDocs is a dependency-free, single-page documentation template designed for indie tools, open-source libraries, CLI utilities, and lightweight APIs. Open `index.html` directly, replace the placeholder manual content, and publish without a static-site generator or build step.

The included demo documents **Lumen**, a fictional local-first key-value store and sync tool. Replace all product names, commands, endpoints, and configuration keys before publishing.

## Features

- Responsive 3-column layout on wide screens: sticky categorized sidebar, focused `66ch` documentation column, and sticky quick-reference rail
- Instant section filtering with `<search>` and `/` keyboard shortcut
- Sticky sidebar scrollspy using CSS `scroll-target-group` / `:target-current` with `IntersectionObserver` fallback
- Accessible install tabs (`[role="tablist"]` with arrow, `Home`, and `End` keyboard navigation)
- Semantic callouts (`Note`, `Tip`, `Warning`), copyable code figures, structured config/API tables, and `<details>` troubleshooting disclosures
- Clean A4 `@media print` stylesheet and Print / Save PDF button
- Zero frameworks, external fonts, search servers, or build tooling

## Preview

| Desktop | Mobile |
| --- | --- |
| ![CalmDocs desktop preview](preview/calmdocs-desktop.png) | ![CalmDocs mobile preview](preview/calmdocs-mobile.png) |

## Getting Started

### Download

Download the repository ZIP from GitHub, extract it, and open `index.html` in a modern browser.

### Clone

```sh
git clone https://github.com/awekhstudio/calmdocs.git
cd calmdocs
```

No installation or build command is required.

## Customization

1. Replace the fictional **Lumen Manual** copy, CLI commands, TOML keys, and HTTP endpoints in `index.html`.
2. Replace `assets/images/architecture-diagram.svg` with your own system diagram and update its `width`, `height`, and `alt` text.
3. Edit `:root` design tokens in `assets/css/style.css` (`--color-*`, `--measure`, `--container`).
4. Update canonical URLs, Open Graph metadata, `sitemap.xml`, `robots.txt`, and `SECURITY.md` before publishing.

## Repository Structure

```text
calmdocs/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   ├── workflows/pages.yml
│   └── pull_request_template.md
├── assets/
│   ├── css/
│   │   ├── reset.css
│   │   └── style.css
│   ├── icons/favicon.svg
│   ├── images/architecture-diagram.svg
│   └── js/main.js
├── preview/
│   └── README.md
├── .editorconfig
├── .gitignore
├── 404.html
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── SECURITY.md
├── index.html
├── robots.txt
└── sitemap.xml
```

## Deployment

All paths are relative, so CalmDocs works on GitHub Pages, Netlify, Cloudflare Pages, or any static host using the repository root as the publish directory.

## Accessibility

CalmDocs includes a skip link targeting `<h1>`, semantic landmarks (`header`, `nav`, `main`, `search`, `aside`, `footer`), keyboard-navigable tabs, keyboard-scrollable `<pre>` code regions, polite `aria-live` filter feedback, `:focus-visible` outlines, forced-colors support, and `prefers-reduced-motion` support.

## License

[MIT](LICENSE)

## Credits

CalmDocs is designed and maintained by [@awekhstudio](https://ast.web.id).
