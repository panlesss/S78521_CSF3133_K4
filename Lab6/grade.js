// List of errors found in the given code:
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" must be onsubmit="return checkMark()", otherwise return false is ignored and the form still submits
// Error 2 (grade.html, Line 17): onclick="showtable()" is the wrong name, the function is showTable() (case matters, so it is "not defined")
// Error 3 (grade.html, Line 19): script src="grades.js" is wrong, the file is grade.js
// Error 4 (grade.js, Line 5): if (name = "") assigns the value, it must compare with ===
// Error 5 (grade.js, Line 9): isNan is wrong, the function is isNaN
// Error 6 (grade.js, Line 14): mark < 0 && mark > 100 is never true, it must be mark < 0 || mark > 100
// Error 7 (grade.js, Line 28): getElementByID is wrong, it is getElementById
// Error 8 (grade.js, Line 30): style.colour is wrong, it is style.color
// Error 9 (grade.js, Line 31): return true lets the form submit and reload the page, so the result disappears. It must be return false
// Error 10 (grade.js, Line 38): the loop starts at i = 1 so grade A is skipped, it must start at i = 0
// Error 11 (grade.js, Line 42): innerHtml is wrong, it is innerHTML

// Make text safe before it is put into innerHTML
function escapeHTML(text) {
	return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// ===== checkMark(): validate the form and show the grade =====
function checkMark() {
	let name = document.forms["gradeForm"]["name"].value.trim();
	let mark = document.forms["gradeForm"]["mark"].value.trim();

	// Empty name
	if (name === "") {
		alert("Name must be filled out.");
		return false;
	}
	// NEW: empty mark
	if (mark === "") {
		alert("Mark field cannot be empty.");
		return false;
	}
	// Not a number
	if (isNaN(mark)) {
		alert("Please enter a valid numeric value.");
		return false;
	}
	// Out of range
	mark = parseInt(mark);
	if (mark < 0 || mark > 100) {
		alert("Mark must be between 0 and 100.");
		return false;
	}

	// Decide the grade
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

	// Show the result
	let resultBox = document.getElementById("result");
	resultBox.innerHTML = escapeHTML(name) + " got grade " + grade;

	// NEW: colour depends on the grade (green for A and B, orange for C, red for F)
	if (grade === "A" || grade === "B") {
		resultBox.style.color = "green";
	} else if (grade === "C") {
		resultBox.style.color = "orange";
	} else {
		resultBox.style.color = "red";
	}

	// NEW: show the date and time it was checked
	document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();

	// Stop the form from reloading the page so the result stays
	return false;
}

// ===== NEW: randomMark(): put a random whole number from 0 to 100 in the mark field =====
function randomMark() {
	document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

// ===== showTable(): build the grade table with a for loop =====
function showTable() {
	let grades = ["A", "B", "C", "F"];
	let ranges = ["80-100", "65-79", "50-64", "0-49"];
	let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
	for (let i = 0; i < grades.length; i++) {
		tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
	}
	tableHTML += "</table>";
	document.getElementById("tableContainer").innerHTML = tableHTML;
}
