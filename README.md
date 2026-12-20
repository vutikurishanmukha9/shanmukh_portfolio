# Shanmukh Vutikuri — Portfolio

[View the portfolio](https://shanmukhworld.netlify.app)

The homepage collects software projects, data analysis case studies, career experience, and research. The [Design Studio](https://shanmukhworld.netlify.app/design) presents product design case studies, interactive experiments, and an independently reusable React component kit.

## Run locally

Use Node.js 22 and npm.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The project uses React, TypeScript, Vite, React Router, and Tailwind CSS. The production build emits share metadata for project, Studio case, and analysis routes. The generated site is served from `dist/`.

## Contact form

The live site uses Netlify Forms. Netlify detects the `contact` form in [public/__forms.html](public/__forms.html) during deployment. Keep its form name and fields in sync with [ContactForm.tsx](src/components/ContactForm.tsx). Local Vite serves the page, and Netlify processes submissions on a deployed site where Forms is enabled.

## Reuse a Studio component

Open the [component kit](https://shanmukhworld.netlify.app/design#design-stash) to try accessible UI controls, copy examples, and download the React source and CSS. The kit is available under its [MIT license](src/components/design/studio/kit/LICENSE.txt).
