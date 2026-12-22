# GadgetNest: Product Showcase Webpage

**Practical 3 (Unit 3: CSS)**, Web Development Laboratory

A responsive product showcase built with HTML5 and an external CSS stylesheet.

> GadgetNest is a demo store created for this assignment. Nothing is for sale, and the buttons are for styling practice only.

## Features

- Four product cards with image, name, description and price
- Separate stylesheet with CSS variables, typography, colours, backgrounds and box-model properties
- CSS Grid for the card layout and Flexbox inside each card
- Smooth hover effects on cards and buttons
- Sale badges placed with CSS positioning
- Responsive layout: four, two or one column depending on screen width

## Requirement checklist

| Requirement | Where it is implemented |
|---|---|
| At least four cards with name, image, price and description | `.card` elements in `index.html` |
| External stylesheet for typography, colours, backgrounds, box model | `css/style.css` |
| Grid or Flexbox with consistent spacing | `.product-grid` (Grid), `.card-body` (Flexbox) |
| Hover effects with pseudo-classes and transitions | `.card:hover`, `.btn:hover`, `transition` |
| Sale badge using positioning | `.badge` (`absolute`) inside `.card` (`relative`) |
| Media query for mobile screens | `@media` rules at 900px and 600px |

## Folder structure

```
product-showcase-css/
├── index.html
├── css/
│   └── style.css
├── images/
│   ├── headphones.svg
│   ├── smartwatch.svg
│   ├── speaker.svg
│   └── keyboard.svg
└── README.md
```

## How to run

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Resize the window to see the responsive layout.

## Push to GitHub

Create an empty public repository named `product-showcase-css` on GitHub (do not add a README there). Then run these commands inside the project folder, replacing `thatcodingcinephile`:

```bash
git init
git add .
git commit -m "Add Practical 3: product showcase with CSS"
git branch -M main
git remote add origin https://github.com/thatcodingcinephile/web-development-projects/unit-3-practical.git
git push -u origin main
```

## Technologies

- HTML5
- CSS3

## Author

**Rakshit Choubey**
B.Tech, Computer Science and Engineering (Section B2)
Rungta International Skills University, Bhilai

**Course:** Web Development: HTML, CSS, and JavaScript (RU-100-01-00002-V2)
