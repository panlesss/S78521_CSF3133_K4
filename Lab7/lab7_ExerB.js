// ===== PROGRESS BAR: 25% for each of the 4 fields that is filled in =====
const fields = document.querySelectorAll("#signup input, #signup select");   // name, e-mail, phone, activity
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const readyText = document.getElementById("ready");
const progressBox = document.getElementById("progressBox");
const form = document.getElementById("signup");

// Count the filled fields and update the bar, the percentage text and the message
function updateProgress() {
    let filled = 0;
    for (let i = 0; i < fields.length; i++) {
        if (fields[i].value.trim() !== "") {     // a cleared field is not counted
            filled++;
        }
    }
    const percent = filled * 25;                 // 4 fields x 25% = 100%

    bar.style.width = percent + "%";
    percentText.textContent = percent + "%";
    progressBox.setAttribute("aria-valuenow", percent);   // for screen readers

    // At 100% show the message and turn the bar green
    if (percent === 100) {
        readyText.textContent = "Ready to submit!";
        bar.classList.add("complete");
    } else {
        readyText.textContent = "";
        bar.classList.remove("complete");
    }
}

// Update every time the user types, picks an option or clears a field
for (let i = 0; i < fields.length; i++) {
    fields[i].addEventListener("input", updateProgress);
    fields[i].addEventListener("change", updateProgress);   // the <select> list
}

// ===== FORM SUBMIT: show a thank-you message and clear the form =====
form.addEventListener("submit", function (event) {
    event.preventDefault();                      // this is a front-end demo, nothing is sent
    form.reset();
    updateProgress();                            // bar goes back to 0%
    readyText.textContent = "Thank you for joining KampusFit!";
});
