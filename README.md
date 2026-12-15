# Kadhiravan E.G — Personal portfolio

A static portfolio featuring cloud security infrastructure, DevSecOps projects, Linux tooling, education, and cybersecurity learning.

## Run locally

Open `index.html` in a browser, or serve the directory:

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000. No build step is needed. GitHub Pages serves the files directly.

## Files

- `index.html`: portfolio content, project links, and semantic page structure.
- `styles.css`: blue and slate design system, responsive layouts, print styles, and reduced-motion support.
- `script.js`: accessible mobile menu, clipboard feedback, and footer year.

The site uses DM Sans, Barlow Condensed, and IBM Plex Mono through Google Fonts, with local system fallbacks. The security diagram is inline SVG. The contact form posts to the existing Formspree endpoint; test delivery separately before relying on it.

## Content maintenance

Update project details, profile URLs, milestones, and contact information in `index.html`. Profile statistics are static values supplied in the portfolio and should be refreshed when needed. A résumé download can be added when the actual PDF is available; the previous missing-file links were removed.

## Verification

The redesign was checked in Chromium at 320, 390, 768, 1024, and 1440 pixels for horizontal overflow, valid section links, and JavaScript errors. Mobile menu opening, Escape dismissal, and closing after navigation were also checked. No contact messages were submitted during verification.
