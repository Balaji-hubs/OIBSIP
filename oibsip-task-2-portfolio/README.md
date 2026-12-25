# Erubandi Durga Balaji Portfolio

A premium, responsive developer portfolio for Erubandi Durga Balaji, a third-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Google Fonts

## Website Sections

- Hero and introduction
- About
- Technical skills
- Featured projects
- Certificates and achievements
- Education and internship experience
- Contact form and social links

## Featured Projects

- Interactive Image Gallery
- Calculator Application
- AI Study Planner
- Digital Banking and Expense Analytics

## Run Locally

Open `index.html` directly in a browser, or start a local server from this folder:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Add the Profile Photo

The profile photo is downloaded at `assets/profile/profile.webp`. To replace it, add the preferred image at the same path or update the `img` source in `index.html`.

## Add Certificates

Certificate images are stored in `assets/certificates/` and linked from the certificate cards in `index.html`. Add future certificates to that folder and create a matching card with a View Certificate link.

## Add the Resume

Place the resume at:

```text
assets/Durga-Balaji-Resume.pdf
```

The existing Download Resume button is a placeholder until that file is added. Update the button's `aria-disabled` attribute and remove the placeholder JavaScript behavior after adding the PDF.

## GitHub Pages Deployment

1. Create or open the repository containing this folder.
2. Commit and push `DurgaBalaji_Task2/` to the repository.
3. Open repository Settings.
4. Open Pages.
5. Choose the branch and `/ (root)` folder.
6. Save and wait for GitHub to publish the site.
7. Open `https://YOUR-USERNAME.github.io/REPOSITORY/DurgaBalaji_Task2/`.
