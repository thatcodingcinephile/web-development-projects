// Permitted range of marks for every subject
const MIN_MARKS = 0;
const MAX_MARKS = 100;

// References to elements on the page
const form = document.getElementById("marks-form");
const calculateButton = document.getElementById("calculate-btn");
const nameInput = document.getElementById("student-name");
const markInputs = document.querySelectorAll(".mark");
const resultBox = document.getElementById("result");

// Shows an error under an input. An empty message clears the error.
function setError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.setAttribute("aria-invalid", message !== "");
}

// Returns an error message for the name, or "" if it is valid
function checkName(name) {
    if (name === "") {
        return "Please enter the student name.";
    }
    // Letters of any language, spaces, dots, apostrophes and hyphens
    if (!/^\p{L}[\p{L}\p{M} .'-]*$/u.test(name)) {
        return "Use letters only (spaces . ' - are allowed).";
    }
    return "";
}

// Returns an error message for a marks input, or "" if it is valid
function checkMarks(input) {
    if (input.validity.badInput) {
        return "Please enter a number.";
    }
    if (input.value.trim() === "") {
        return "Please enter the marks.";
    }
    const marks = Number(input.value);
    if (marks < MIN_MARKS || marks > MAX_MARKS) {
        return `Marks must be between ${MIN_MARKS} and ${MAX_MARKS}.`;
    }
    return "";
}

// Validates every field and returns true only if all are correct
function validateForm() {
    const nameError = checkName(nameInput.value.trim());
    setError(nameInput, nameError);
    let isValid = nameError === "";

    markInputs.forEach(function (input) {
        const error = checkMarks(input);
        setError(input, error);
        if (error !== "") {
            isValid = false;
        }
    });

    return isValid;
}

// Rounds a number to two decimal places
function roundTwo(value) {
    return Math.round(value * 100) / 100;
}

// Calculates the total and percentage from an array of marks
function calculateResult(marks) {
    let total = 0;
    for (const mark of marks) {
        total += mark;
    }
    const percentage = (total / (marks.length * MAX_MARKS)) * 100;
    return { total: roundTwo(total), percentage: roundTwo(percentage) };
}

// Assigns a grade using conditional statements
function getGrade(percentage) {
    if (percentage >= 90) {
        return "A+";
    } else if (percentage >= 80) {
        return "A";
    } else if (percentage >= 70) {
        return "B";
    } else if (percentage >= 60) {
        return "C";
    } else if (percentage >= 40) {
        return "D";
    } else {
        return "F";
    }
}

// Writes the result onto the page (DOM manipulation)
function showResult(name, total, percentage, grade) {
    document.getElementById("result-name").textContent = name;
    document.getElementById("result-total").textContent =
        `${total} / ${markInputs.length * MAX_MARKS}`;
    document.getElementById("result-percentage").textContent =
        `${percentage.toFixed(2)}%`;
    document.getElementById("result-grade").textContent = grade;

    resultBox.classList.toggle("fail", grade === "F");
    resultBox.hidden = false;
}

// Handle the Calculate button click (pressing Enter also triggers it)
calculateButton.addEventListener("click", function (event) {
    event.preventDefault(); // stop the page from reloading

    if (!validateForm()) {
        resultBox.hidden = true;
        document.querySelector(".invalid").focus();
        return;
    }

    const marks = Array.from(markInputs, function (input) {
        return Number(input.value);
    });
    const { total, percentage } = calculateResult(marks);

    showResult(nameInput.value.trim(), total, percentage, getGrade(percentage));
});

// When a value is edited, remove its error and hide the old result
form.addEventListener("input", function (event) {
    setError(event.target, "");
    resultBox.hidden = true;
});

// Reset also clears the errors and the result
form.addEventListener("reset", function () {
    setError(nameInput, "");
    markInputs.forEach(function (input) {
        setError(input, "");
    });
    resultBox.hidden = true;
});
