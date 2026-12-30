# A Recipe for a Great Hire
A standalone, static, independent job-application course by Catherine Bordeau. Made for Heather Wells and the Nothing Bundt Cakes L&D team. Not an official company product.

## Preview
Open `index.html` directly in a modern browser. For the full embedded PrivacyLab course and its readings, use a local static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Publish with GitHub Pages
1. Create a new public or eligible private GitHub repository, e.g., `a-recipe-for-a-great-hire`.
2. Extract this ZIP and upload **the contents** of the course folder, keeping all directories and `.nojekyll`. Ensure `index.html` is in the repository root.
3. Open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/ (root)**, and save.
4. When GitHub Pages finishes deploying, copy its published URL and test all chapters and links.
5. Share that URL with Heather. No build tools, dependencies, APIs, accounts, or server-side configuration are needed for the course.

## Review before publishing
- This repository is designed to be public. Review the portfolio PDFs, PrivacyLab snapshot, and professional information before upload; only publish work that you have permission to share.
- Four prepared portfolio PDFs are included; healthcare has a public-facing summary instead of potentially confidential client materials. The résumé is a selected web résumé derived from the user's education CV and does not include a private phone number or email.
- The bilingual PrivacyLab learning website is included locally under `privacy-lab/` from the portfolio's deployable site snapshot.
- The Upwork and LinkedIn URLs come from the user's supplied profile information. External sites may need an account.
- The main course uses session storage for answers and ingredient exploration (no network transmission). The included PrivacyLab project may use its own local browser storage. No analytics or external tracking added.
- The certificate is a playful printable HTML certificate; it is not an official credential.
- Meta robots noindex is included for the main application pages, but public GitHub Pages is not private or access-controlled.

## Edit
- `index.html`: approved course copy, links, chapters, portfolio.
- `app.js`: navigation, ingredient exploration, scenario and final-check feedback.
- `styles.css`: responsive layout, art direction, print style, and focus states.
- `resume.html`, `portfolio/healthcare.html`, `certificate.html`: supplemental pages.
- `assets/`: original illustrative bakery photography, self-hosted fonts (licenses included).
- `portfolio/`: prepared portfolio samples and cover previews.
- `privacy-lab/`: deployable bilingual sample.
