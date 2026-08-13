# Internship Report – Phạm Quang Thiện

Hugo website for the 3-Tier HA AWS VPC internship report.

## GitHub Pages

1. Upload this repository to GitHub.
2. Use the `main` branch.
3. Go to **Settings → Pages**.
4. Set **Source** to **GitHub Actions**.
5. Push changes. The workflow in `.github/workflows/hugo.yaml` builds and deploys the site.

The site intentionally does not commit the generated `public/` directory; GitHub Actions builds it on every push.
