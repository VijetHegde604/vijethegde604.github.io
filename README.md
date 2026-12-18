# Vijet Hegde — Portfolio

A responsive, static portfolio built with plain HTML, CSS, and JavaScript. It has no build step, package manager, or paid hosting requirement.

## Run locally

From this directory:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Publish with GitHub Pages

This repository is named `vijethegde604.github.io`, so publish the repository root directly:

1. Push the files to the `main` branch.
2. In **Settings → Pages**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
3. Save and wait for GitHub Pages to finish deploying. The site will be available at `https://vijethegde604.github.io`.

## Personalise before publishing

Open `assets/js/main.js` to update the email or LinkedIn profile if either changes:

```js
const profile = {
  linkedinUrl: "https://www.linkedin.com/in/YOUR-HANDLE/",
  email: "you@example.com"
};
```

The LinkedIn and email links appear only when you provide values. Do not publish a private email address unless you want it public.

The internship is listed without dates or responsibilities. Add those only if you want them shown and can verify the details. The IEEE publication title and link are intentionally marked as placeholders in the profile README.

## Files

```text
portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/styles.css
    └── js/main.js
```
