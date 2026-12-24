# AI Study Planner — Landing Page

A polished, responsive marketing landing page for the AI Study Planner concept, created as **Oasis Infobyte Web Development and Designing Internship — Level 1, Task 1 (Landing Page)**.

## Project overview

The page introduces the study-planning capabilities described in the project brief with a custom text-based identity, feature cards, a three-step overview, illustrative dashboard previews and clear setup notes for links that still need real project details.

The workspace inspected for this task contained no application source, assets or deployment configuration. The dark navy and bright blue palette was updated to follow the visual reference screenshot supplied later; it is not a verified match to application source or full brand guidelines. Dashboard visuals and figures are mock content for illustration only; they are not screenshots or live application data.

## Technologies

- HTML5
- CSS3 (custom properties, Grid and Flexbox)
- Vanilla JavaScript

No frameworks, build tools, backend or database are required. Google Fonts are an optional external font source; the CSS declares local sans-serif fallbacks.

## Features

- Responsive sticky navigation with an accessible mobile menu
- Hero section with a CSS/HTML dashboard illustration
- Nine feature cards, About section and three-step workflow
- Product overview mockup with explicitly illustrative sample metrics
- Contact/footer links and a setup-aware call to action
- Smooth anchor navigation, subtle scroll reveals and reduced-motion support
- Keyboard skip link and semantic page sections

## Project structure

```text
oibsip-task-1-landing-page/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally

1. Open this folder in VS Code.
2. Open `index.html` in a browser, or use the VS Code **Live Server** extension if installed.

The page is static and needs no install or build step.

## Customize before publishing

1. **Branding:** Update the text logo and CSS custom properties at the top of `style.css` to match the real application once its branding is available.
2. **Application URL:** The CTA currently points to the Contact section because no application URL was present in the workspace. Replace its `href` in `index.html` with the deployed application URL when known.
3. **Contact/social details:** Replace `your-email@example.com`, `your-username` GitHub and LinkedIn links with verified destinations. These are explicit placeholders, not actual contact details.
4. **Feature claims and previews:** Confirm the feature list and replace the illustrative dashboard/sample data with approved application content or actual product assets before presenting them as live product functionality.
5. **Fonts:** Google Fonts are loaded from the network. For offline use, remove the font `<link>` tags; the local fallback fonts remain available.

## Deployment

This static site can be deployed to any static hosting provider. Publish the contents of `oibsip-task-1-landing-page/` as the site root (or configure the host to use this directory). No build command is needed. Verify the app, contact and social URLs before deployment.
