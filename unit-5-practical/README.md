# Rakshit Choubey | Portfolio

My personal portfolio website, built with plain HTML, CSS and JavaScript in a minimal orange and cream design.

**Live website:** [App Link](https://rakshit-choubey-portfolio.netlify.app/)

## Features
- Responsive layout with a mobile menu
- Name reveal animation and a rotating "currently learning" word
- Scroll progress bar, active navigation links and fade-in sections
- "1% better every day" slider that shows how small daily progress compounds
- Hover effects on project rows and buttons
- Profile photo that follows the mouse slightly on desktop
- One-click email copy
- Reduced motion for visitors who have that setting turned on

## Built with
HTML5, CSS3 (Grid, Flexbox, transitions, media queries), vanilla JavaScript and the Bricolage Grotesque font from Google Fonts. No build step or framework.

## Folder structure
```
.
├── index.html
├── css/style.css
├── js/script.js
├── images/profile.jpg
└── README.md
```

## Run locally
```bash
git clone https://github.com/YOUR-USERNAME/portfolio.git
cd portfolio
```
Then open `index.html` in a browser.

## Upload to GitHub
For a new, empty public repository, run these inside the project folder:

```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

If the repository already has the earlier version, copy the new files into it and run:

```bash
git add -A
git commit -m "Redesign portfolio"
git push
```

## Deploy
- **Netlify:** Add new project → Import an existing project → GitHub → select the repository. Leave the build command empty and set the publish directory to `.`.

Later pushes to `main` redeploy the site automatically.

## Testing checklist
- [ ] Styles, font and profile photo load on the live URL
- [ ] Navigation links scroll to the correct sections
- [ ] Mobile menu opens and closes
- [ ] Slider updates the number
- [ ] Email, GitHub, LinkedIn and project links are correct
- [ ] No sideways scrolling on a phone

## About
Practical 5 (Web Hosting and Deployment), Web Development Laboratory, RU-100-01-00002-V2.

**Rakshit Choubey**, BTech Computer Science, Rungta International Skills University, Bhilai.
