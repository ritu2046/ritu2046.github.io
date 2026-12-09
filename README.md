# Ritu Adhikari — Nursing Informatics Portfolio

A professional portfolio presenting registered nursing experience, Neuro ICU clinical expertise and graduate education in Nursing Informatics, with a focus on clinical workflows, healthcare technology, documentation quality and patient safety.

The portfolio highlights the connection between clinical nursing practice and informatics through professional experience, graduate academic projects, clinical workflow analysis and data-informed approaches to healthcare improvement.

Professional clinical experience is distinguished from academic projects, simulations and proposed improvements.

## Live Website

**[View Nursing Informatics Portfolio](https://ritu2046.github.io/)**

- **Production release:** V1.0.3
- **Professional résumé:** V1.8
- **Hosting:** GitHub Pages
- **Deployment status:** Deployed and verified on December 8, 2026
- **Professional contact:** [LinkedIn](https://www.linkedin.com/in/ritu-adhikari1/)

[View Professional Résumé (PDF)](https://ritu2046.github.io/assets/documents/Ritu_Adhikari_Nursing_Informatics_Resume.pdf)

## Portfolio Highlights

- Registered nursing and Neuro ICU clinical experience
- Graduate education in Nursing Informatics
- Clinical documentation, interdisciplinary workflows and patient safety
- Healthcare technology and clinical systems
- Graduate informatics projects and case studies
- Professional education, licensure, certifications and honors

## Featured Informatics Projects

| Project | Academic focus |
|---|---|
| [EHR Workflow Analysis and Proposed Redesign](https://ritu2046.github.io/projects/ehr-workflow-analysis/) | Clinical documentation workflows and proposed process improvements |
| [Barcode Medication Administration: Health IT Evaluation Plan](https://ritu2046.github.io/projects/bcma-evaluation-plan/) | Healthcare technology evaluation and medication safety |
| [Healthcare IT Project Scheduling and Implementation Planning](https://ritu2046.github.io/projects/healthcare-it-project-planning/) | Academic project simulation, implementation planning and scheduling |

These projects represent graduate academic work and are presented within their approved educational scope. Proposed improvements and simulated activities are not represented as implemented clinical outcomes.

## Technology

The portfolio is built with React and Vite as a static multi-page website, hosted on GitHub Pages and maintained through a controlled GitHub Actions deployment workflow.

- React
- Vite
- JavaScript
- CSS
- Inter typography
- ESLint
- GitHub Actions
- GitHub Pages

The website uses a consistent, responsive visual design focused on professional presentation, readability and accessibility.

## Project Structure

```text
.github/
  workflows/
    deploy.yml      Controlled GitHub Pages deployment
index.html          Homepage HTML entry
projects/           Individual case-study HTML entries
src/
  App.jsx           Main application component
  main.jsx          Application entry
  assets/           Source image assets
  components/       Reusable UI components
  data/             Portfolio content and route definitions
  pages/            Page components
  styles/           Shared styling
  utils/            Supporting utilities
public/
  assets/           Approved static documents and assets
  licenses/         Third-party font license notices
  favicon.ico       Website favicon
  favicon.svg       Scalable website favicon
  robots.txt        Search crawler directives
  sitemap.xml       Public page discovery
  social-preview.png Social sharing preview
vite.config.js      Vite multi-page build configuration
eslint.config.js    ESLint configuration
package.json        Dependencies and scripts
package-lock.json   Locked dependency versions
README.md           Project documentation
```

## Local Development

Use a supported Node.js and npm environment compatible with the locked project dependencies.

For a fresh authorized checkout, install dependencies from the lockfile:

```bash
npm ci
```

Start the local development server:

```bash
npm run dev
```

Open the loopback development URL printed by Vite. Keep development and preview servers bound to `127.0.0.1`.

An existing working installation does not need to be reinstalled for routine documentation review.

## Build, Lint and Preview

For authorized application changes, perform the appropriate validation:

```bash
npm run lint
npm run build
npm run preview
```

The build outputs static files to `dist/`.

Review relevant changes locally, including direct case-study URLs, page refresh, navigation, responsive layout, keyboard operation and résumé download.

## Hosting and Release

The production website is hosted on GitHub Pages at:

https://ritu2046.github.io/

Production publication is managed through the existing GitHub Actions workflow in `.github/workflows/deploy.yml`.

The workflow requires manual dispatch from the approved production branch with explicit publication confirmation. It installs locked dependencies, runs lint and build checks, validates the production artifact and publishes the validated static output.

Source HTML and local QA builds retain their `noindex, nofollow` metadata. The controlled production workflow prepares approved public pages for indexing without modifying the source HTML.

Application changes require feature-branch review, appropriate validation and an approved pull request before any separately authorized production deployment.

Before publication, verify approved content, static assets, canonical URLs, page metadata, social sharing previews and discovery files. Following deployment, verify the live HTTPS website, navigation, résumé download, professional contact link and direct page access.

Repository README-only corrections do not require website redeployment.

## Release History

The current deployed production version is **V1.0.3**.

| Production version | Deployment date | Résumé version | Description |
|---|---|---|---|
| [V1.0.0](https://github.com/ritu2046/ritu2046.github.io/tree/v1.0.0) | December 4, 2026 | V1.5 | Initial authorized production release |
| [V1.0.1](https://github.com/ritu2046/ritu2046.github.io/tree/v1.0.1) | December 4, 2026 | V1.5 | Development dependency security maintenance |
| [V1.0.2](https://github.com/ritu2046/ritu2046.github.io/tree/v1.0.2) | December 5, 2026 | V1.6 | Résumé portfolio link enhancement and deployment fingerprint alignment |
| [V1.0.3](https://github.com/ritu2046/ritu2046.github.io/tree/v1.0.3) | December 8, 2026 | V1.8 | Verified ACLS credential enhancement and approved résumé update |

The four annotated Git tags were created and published retrospectively on December 9, 2026, to identify these historical production deployments. Tag creation did not trigger a new production deployment, and no GitHub Releases were created.

## Privacy and Content Maintenance

The portfolio contains only approved professional information, appropriately generalized clinical content and authorized academic project material.

Patient identifiers, confidential employer or institutional materials, restricted educational records, private credential evidence, personal contact information and other sensitive data must not be included in public source files, assets, build artifacts, logs or repository history.

Do not submit private builds to external validators or sharing services. Review public assets and release history before publication. Hiding restricted content in the interface is not sufficient to prevent exposure.

Professional contact is provided through LinkedIn.

The established production design and professional content are maintained as a stable release. Future changes are limited to verified factual corrections, defects, necessary security or accessibility maintenance, significant professional achievements, earned credentials and approved informatics evidence.

Preserve the existing visual design, publication safeguards and applicable third-party license notices.

## Professional Contact

Connect with Ritu Adhikari on [LinkedIn](https://www.linkedin.com/in/ritu-adhikari1/) for career opportunities, professional networking and Nursing Informatics discussions.
