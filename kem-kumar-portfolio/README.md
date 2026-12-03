# Kem Kumar K — Portfolio

A responsive, light-theme developer portfolio built with React, Vite, Framer Motion and Lucide icons.

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS).
2. Open this folder in VS Code.
3. Open the VS Code terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in the `dist` folder.

## Personalise before publishing

- Add your actual LinkedIn and GitHub profile URLs in `src/App.jsx` (the CV supplied listed the platforms but did not include their URLs).
- Add GitHub/live-demo links for each project when available.
- Replace the abstract initials-based hero graphic with a professional photo if you want one.
- Check that the CV PDF in `public/` is the latest version.

## Deploy with Vercel

1. Push this project to a GitHub repository.
2. Sign in to Vercel and import the repository.
3. Keep the defaults: Vite is detected automatically, build command `npm run build`, output directory `dist`.
4. Deploy.

## CV content used

The portfolio content is based on the supplied one-page CV. No work experience or project URLs were listed, so those have not been invented.
