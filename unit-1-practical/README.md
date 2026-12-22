# Personal Profile Webpage

**Practical 1 (Unit 1: HTML Fundamentals)**, Web Development Laboratory

A single-page personal profile built with semantic HTML5. It presents an introduction, educational qualifications, interests, useful links and contact details.

## Features

- Complete HTML5 document structure
- Semantic layout using `header`, `nav`, `main`, `section` and `footer`
- In-page navigation links and a "Back to top" link
- Profile image with alternative text and fixed dimensions
- Education table with a caption, column headings and row headings
- External links that open safely in a new tab
- Email link using `mailto:`

## Requirement checklist

| Requirement | Where it is implemented |
|---|---|
| HTML5 document with proper structure and semantic elements | `<!DOCTYPE html>`, `html`, `head`, `body` and semantic tags |
| Page title, main heading, three sections | `<title>`, `<h1>`, `#introduction`, `#education`, `#interests` |
| Profile image with alternative text and dimensions | `<img alt="..." width="200" height="200">` |
| Two useful website links and one email link | `#links` section and the `mailto:` link in the footer |
| Table of educational qualifications with headings | `<table>` inside `#education` |
| Page organised with semantic tags | `header`, `nav`, `main`, `section`, `footer` |

## Folder structure

```
personal-profile-webpage/
├── index.html          # The webpage
├── images/
│   └── profile.jpg     # Profile photo
└── README.md           # Project documentation
```

## How to run

1. Download or clone this repository.
2. Open `index.html` in any modern web browser.

No installation or server is needed.

## Push to GitHub

Create an empty public repository named `personal-profile-webpage` on GitHub (do not add a README there). Then run these commands inside the project folder, replacing `thatcodingcinephile`:

```bash
git init
git add .
git commit -m "Add Practical 1: personal profile webpage"
git branch -M main
git remote add origin https://github.com//thatcodingcinephile/web-development-projects/unit-1-practical.git
git push -u origin main
```

## Technologies

- HTML5
- A small amount of embedded CSS for readability

## Author

**Rakshit Choubey**
B.Tech, Computer Science and Engineering (Section B2)
Rungta International Skills University, Bhilai

**Course:** Web Development: HTML, CSS, and JavaScript (RU-100-01-00002-V2)
