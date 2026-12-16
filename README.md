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
- `styles.css`: brutalist black and paper design system with orange concentrated in the project index, responsive layouts, print styles, and reduced-motion support.
- `script.js`: accessible mobile menu, clipboard feedback, and footer year.

The site uses DM Sans and Barlow Condensed through Google Fonts, with system fallbacks. The hero features a project index linking to the featured projects. The contact form posts to the existing Formspree endpoint; test delivery separately before relying on it.

## Content maintenance

Update project details, profile URLs, milestones, and contact information in `index.html`. Profile statistics are static values supplied in the portfolio and should be refreshed when needed. A résumé download can be added when the actual PDF is available; the previous missing-file links were removed.

## Verification

The redesign was checked in Chromium at 320, 390, 768, 1024, and 1440 pixels for horizontal overflow, valid section links, and JavaScript errors. Mobile menu opening, Escape dismissal, closing after navigation, clipboard success and failure feedback, and reduced-motion behavior were also checked. No contact messages were submitted during verification.
