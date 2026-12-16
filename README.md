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

The site uses DM Sans and Barlow Condensed through Google Fonts, with system fallbacks. The hero features a project index linking to the featured projects. Project screenshots are stored locally under `assets/projects/`; CloudCompliance and Nodewipe have separate case studies under `case-studies/`. The contact form posts to the existing Formspree endpoint; test delivery separately before relying on it.

## Content maintenance

Update project details, profile URLs, milestones, and contact information in `index.html`. Release evidence is a dated snapshot checked on 16 December 2026. Update release links when new versions ship. `KADHIRAVANEG-Resume.pdf` is the PDF selected by the owner from the root of their Desktop; replace it when the résumé changes. Screenshot sources and credential provenance are recorded in `CONTENT-SOURCES.md`.

## Verification

The redesign was checked in Chromium at 320, 390, 768, 1024, and 1440 pixels for horizontal overflow, valid section links, and JavaScript errors. Mobile menu opening, Escape dismissal, closing after navigation, clipboard success and failure feedback, and reduced-motion behavior were also checked. No contact messages were submitted during verification.


## Contact verification

The form uses progressive enhancement: normal HTML submission works without JavaScript; JavaScript provides an accepted/error status, a 15-second timeout, preserves text after failure, and offers direct email. Local browser tests intercept external requests to exercise success, HTTP error, and network failure without sending messages.

The single authorized live delivery check on 16 December 2026 was blocked with HTTP 403 by Formspree’s Cloudflare browser-signature policy before acceptance. The request was not retried. Inbox delivery remains unconfirmed; direct email is available throughout.
