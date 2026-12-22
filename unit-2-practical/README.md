# TechUtsav 2027: College Fest Information Page

**Practical 2 (Unit 2: HTML5 Web Page Development)**, Web Development Laboratory

An information page for a two-day college fest, built with HTML5. It includes section navigation, an image gallery, an audio player and an event schedule.

> TechUtsav 2027 is a fictional event created for this assignment.

## Features

- Semantic layout using `header`, `nav`, `main`, `section`, `article`, `figure` and `footer`
- Navigation menu linking to every section of the page
- Gallery of three original illustrations with alternative text and captions
- HTML5 audio player with an original jingle
- Schedule table with event names, dates and timings
- Gallery that rearranges itself on narrow screens

## Requirement checklist

| Requirement | Where it is implemented |
|---|---|
| Fest information with heading and description | `header` and `#about` |
| Navigation menu to sections of the same page | `nav` with `#` links |
| Gallery with at least three images and meaningful alt text | `#gallery` |
| Audio or video using an HTML5 multimedia element | `<audio>` in `#jingle` |
| Schedule table with event names, dates and timings | `#schedule` |
| Semantic elements and working navigation links | Whole page |

## Folder structure

```
college-fest-page/
├── index.html
├── images/
│   ├── coding-contest.svg
│   ├── robotics-show.svg
│   └── cultural-night.svg
├── media/
│   └── fest-jingle.mp3
└── README.md
```

## How to run

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Press play on the audio player to hear the jingle.

## Push to GitHub

Create an empty public repository named `college-fest-page` on GitHub (do not add a README there). Then run these commands inside the project folder, replacing `thatcodingcinephile`:

```bash
git init
git add .
git commit -m "Add Practical 2: college fest information page"
git branch -M main
git remote add origin https://github.com/thatcodingcinephile/web-development-projects/unit-2-practical.git
git push -u origin main
```

## Technologies

- HTML5
- A small amount of embedded CSS for layout and readability

## Author

**Rakshit Choubey**
B.Tech, Computer Science and Engineering (Section B2)
Rungta International Skills University, Bhilai

**Course:** Web Development: HTML, CSS, and JavaScript (RU-100-01-00002-V2)
