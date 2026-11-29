// Error 1 (grade.html, Line 19): Script src pointed to "grades.js" instead of "grade.js".
// Error 2 (grade.html, Line 10): Form submission was not prevented, causing the result to disappear on submit.
// Error 3 (grade.html, Line 16): Button called lowercase "showtable()" instead of "showTable()".
// Error 4 (grade.js, Line 2): Missing "=" operator when assigning the name input value.
// Error 5 (grade.js, Line 3): Missing "=" operator and used ")" instead of "]" for mark input.
// Error 6 (grade.js, Line 4): Used single "=" instead of "===" in the empty name check.
// Error 7 (grade.js, Lines 5-7): Missing closing "}" for the empty-name if block.
// Error 8 (grade.js, Line 8): Used "isNan" instead of standard JavaScript "isNaN".
// Error 9 (grade.js, Lines 10-14): Misplaced alert/return inside isNaN block and used "&&" instead of "||" in range check.
// Error 10 (grade.js, Line 16): Missing "=" operator in "mark parseInt(mark);".
// Error 11 (grade.js, Lines 23-26): Missing ")" in "else if (mark >= 50", missing ";", and lowercase "c" instead of "C".
// Error 12 (grade.js, Line 26): Missing "=" operator in "grade "F";".
// Error 13 (grade.js, Lines 28-30): Used "getElementByID", malformed string concatenation, and "style.colour" instead of "style.color".
// Error 14 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, omitting Grade A.
// Error 15 (grade.js, Lines 39-40): Appended "</table>" inside the loop and had a stray "</td></tr>" fragment.
// Error 16 (grade.js, Line 43): Used "innerHtml" instead of "innerHTML".

function checkMark() {
  const name = document.forms["gradeForm"]["name"].value.trim();
  const markRaw = document.forms["gradeForm"]["mark"].value.trim();

  // Validate empty name
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // Extension: Validate empty mark
  if (markRaw === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // Validate numeric input
  if (isNaN(markRaw)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  const mark = parseInt(markRaw, 10);

  // Validate mark range (0-100)
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // Determine letter grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // Display result and set color based on grade
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = name + " got grade " + grade;

  if (grade === "A" || grade === "B") {
    resultEl.style.color = "green";
  } else if (grade === "C") {
    resultEl.style.color = "orange";
  } else {
    resultEl.style.color = "red";
  }

  // Extension: Display date and time when grade was checked
  document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

  return true;
}

// Extension: Generate a random whole number from 0 to 100 in the mark input
function generateRandomMark() {
  const randomMark = Math.floor(Math.random() * 101);
  document.getElementById("mark").value = randomMark;
}

// Render the full grade boundary table (A, B, C, F)
function showTable() {
  const grades = ["A", "B", "C", "F"];
  const ranges = ["80-100", "65-79", "50-64", "0-49"];

  let tableHTML = "<table><tr><th>Grade</th><th>Mark Range</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";

  document.getElementById("tableContainer").innerHTML = tableHTML;
}