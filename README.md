# Vijet Hegde — Portfolio

A responsive, static portfolio built with plain HTML, CSS, and JavaScript. It has no build step, package manager, or paid hosting requirement.

## Run locally

From this directory:

```bash
python3 -m http.server 8000
```

Open <http://localhost:8000>.

## Publish with GitHub Pages

1. Create a **public** GitHub repository named exactly `vijethegde604.github.io`.
2. Copy the contents of this `portfolio/` directory into the repository root. `index.html` must be at the root.
3. Push the files to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. After GitHub Pages finishes deploying, the site will be available at `https://vijethegde604.github.io`.

## Personalise before publishing

Open `assets/js/main.js` and update:

```js
const profile = {
  linkedinUrl: "https://www.linkedin.com/in/YOUR-HANDLE/",
  email: "you@example.com"
};
```

The LinkedIn and email links appear only when you provide values. Do not publish a private email address unless you want it public.

Review the Dscape.AI experience wording and add exact dates or details only if they match your records. The project descriptions are based on the current README files in the linked repositories.

## Files

```text
portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/styles.css
    └── js/main.js
```
