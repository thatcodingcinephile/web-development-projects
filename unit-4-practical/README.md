# Interactive Student Marks Calculator

**Practical 4 (Unit 4: JavaScript Fundamentals)**, Web Development Laboratory

A web calculator that takes a student's name and marks in five subjects, then shows the total, percentage and grade without reloading the page.

## Features

- Inputs for the student name and five subjects, each out of 100
- Validation with a clear message under each incorrect field
- Total, percentage (two decimal places) and grade shown dynamically
- Works with the Calculate button or the Enter key
- Reset button to start again
- Layout that fits phones and desktops

## Grading scale

| Percentage | Grade |
|---|---|
| 90 and above | A+ |
| 80 to below 90 | A |
| 70 to below 80 | B |
| 60 to below 70 | C |
| 40 to below 60 | D |
| Below 40 | F |

The grade is based on the overall percentage, rounded to two decimal places.

## Requirement checklist

| Requirement | Where it is implemented |
|---|---|
| Inputs for name and at least five subjects | `#marks-form` |
| Function for total and percentage | `calculateResult()` |
| Grade using conditional statements | `getGrade()` |
| Validation of the permitted range | `checkMarks()` and `validateForm()` |
| `addEventListener()` for the Calculate click | `calculateButton.addEventListener("click", ...)` |
| Dynamic display using DOM manipulation | `showResult()` |

## Folder structure

```
student-marks-calculator/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## How to run

1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. Enter a name and marks, then select **Calculate**.

## Push to GitHub

Create an empty public repository named `student-marks-calculator` on GitHub (do not add a README there). Then run these commands inside the project folder, replacing `thatcodingcinephile`:

```bash
git init
git add .
git commit -m "Add Practical 4: student marks calculator"
git branch -M main
git remote add origin https://github.com/thatcodingcinephile/web-development-projects/.git
git push -u origin main
```

## Technologies

- HTML5
- CSS3
- JavaScript (no libraries)

## Author

**Rakshit Choubey**
B.Tech, Computer Science and Engineering (Section B2)
Rungta International Skills University, Bhilai

**Course:** Web Development: HTML, CSS, and JavaScript (RU-100-01-00002-V2)
