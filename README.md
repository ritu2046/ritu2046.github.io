# Ritu Adhikari — Nursing Informatics Portfolio

A professional portfolio presenting registered nursing experience, Neuro ICU clinical expertise and graduate education in Nursing Informatics, with a focus on clinical workflows, healthcare technology, documentation quality and patient safety.

The portfolio distinguishes professional clinical experience from graduate academic projects, simulations and proposed improvements. It is built with React and Vite as a static multi-page site.

## Website

Planned production URL: https://ritu2046.github.io/ (deployment verification pending).

Professional contact: [LinkedIn](https://www.linkedin.com/in/ritu-adhikari1/).

## Project structure

```text
index.html       Homepage HTML entry
projects/        Individual case-study HTML entries
src/
  App.jsx        Main application component
  main.jsx       Application entry
  assets/        Source images and fonts
  components/    Reusable UI components
  data/          Portfolio content and route definitions
  pages/         Page components
  styles/        Shared styling
  utils/         Supporting utilities
public/
  assets/        Approved static documents and assets
  licenses/      Third-party font license notices
vite.config.js   Vite multi-page build configuration
package.json     Dependencies and scripts
package-lock.json Locked dependency versions
README.md        Project documentation
```

## Local development

Use a supported Node.js and npm environment compatible with the locked project dependencies. For a fresh authorized checkout, install dependencies from the lockfile using `npm ci`. An existing working installation does not need to be reinstalled for routine review.

```bash
npm run dev
```

Open the loopback development URL printed by Vite. Keep development and preview servers bound to 127.0.0.1.

## Build, lint and preview

```bash
npm run lint
npm run build
npm run preview
```

The build outputs static files to `dist/`. Use the preview URL printed by Vite. Review the build locally, including direct case-study URLs, refresh, navigation, responsive layout, keyboard operation and résumé download.

## Hosting and release

GitHub Pages is the intended hosting platform. The final repository, site URL and base path must be approved and verified before deployment. The multi-page build must use the correct hosting base and retain all eligible HTML entries and static assets. Validate root and repository-subdirectory builds as applicable. Do not publish development builds or assume repository privacy controls website access.

Keep local development and QA builds non-indexable. Before any release, review eligible content and assets, canonical URLs, page titles/descriptions, favicon, social sharing metadata and applicable discovery files. Publish only approved content. Verify the actual HTTPS site and its links, résumé, contact, route refresh and metadata after deployment. Record the verified live URL in this section when available.

## Privacy and content maintenance

Never include patient identifiers, confidential employer or institutional materials, restricted educational records, credentials, private contact details or other sensitive information in source files, assets, builds, logs or repository history. Use only authorized, appropriately generalized content. Do not submit private builds to external validators or sharing services. Review public assets and release history before publication; hiding restricted content in the interface is not sufficient.

Keep professional facts and academic project scope accurate. Update content for material factual changes, meaningful new professional evidence or defects. Preserve the established visual design and use reviewed feature-branch changes with lint/build and relevant regression checks. Review professional contact links and privacy before each release. Retain applicable third-party license notices.
