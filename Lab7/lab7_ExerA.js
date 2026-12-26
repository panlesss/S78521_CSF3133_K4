// ===== SLIDESHOW: show one slide at a time and change every 3 seconds =====
let slideIndex = 0;
function showSlides() {
    let slides = document.getElementsByClassName("slide");   // fix: class name is "slide"

    // Hide every slide first
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide and go back to the first one after the last
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }

    // Show the current slide (array index starts at 0, so subtract 1)
    slides[slideIndex - 1].style.display = "block";

    // Call this function again after 3 seconds (no brackets, so it is not called now)
    setTimeout(showSlides, 3000);
}
showSlides();

// ===== PROGRESS BAR: Join button adds 10%, Reset button clears it =====
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const fullMessage = document.getElementById("fullMessage");
const progressBox = document.getElementById("progressBox");

// Update the bar, the percentage text, the message and the Join button
function updateProgress() {
    bar.style.width = progress + "%";                    // fix: width needs a unit
    percentText.textContent = progress + "%";            // percentage as text
    progressBox.setAttribute("aria-valuenow", progress); // for screen readers

    if (progress >= 100) {
        fullMessage.textContent = "Registration full!";  // message at 100%
        joinBtn.disabled = true;                         // disable the Join button
    } else {
        fullMessage.textContent = "";
        joinBtn.disabled = false;
    }
}

// Join button: add 10% each click, but never go past 100%
joinBtn.addEventListener("click", function () {          // fix: id is "join"
    if (progress < 100) {                                // fix: < 100, not <= 100
        progress += 10;
        updateProgress();
    }
});

// Reset button: back to 0% and enable the Join button again
resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgress();
});

// ===== FAQ: every collapsible button opens and closes its own panel =====
const buttons = document.querySelectorAll(".collapsible");   // fix: dot for class selector

buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
        // The answer panel is the element right after the clicked button
        const panel = btn.nextElementSibling;
        if (panel.style.display === "block") {               // fix: === compares, = assigns
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});
