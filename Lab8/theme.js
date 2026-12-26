// ===== Pantai Permai Resort - theme.js =====
// Runs after Bootstrap's bundle, so the global "bootstrap" object is available.

// ----- Elements used by several behaviours -----
const navbar = document.querySelector(".navbar");
const menu = document.getElementById("mainMenu");
const navLinks = document.querySelectorAll("#mainMenu .nav-link");

// ===== Behaviour 1: footer year =====
// Writes the current year into the copyright line.
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Behaviour 2: close the mobile menu after a tap =====
// On a phone the menu stays open after a link is tapped, so we close it with Bootstrap's Collapse.
document.querySelectorAll("#mainMenu .nav-link, #mainMenu .btn").forEach(function (item) {
    item.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// ===== Behaviour 3: smooth scrolling that stops below the sticky navbar =====
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const id = link.getAttribute("href");
        const target = id.length > 1 ? document.querySelector(id) : null;
        if (!target) { return; }                                   // plain "#" links do nothing special

        event.preventDefault();
        // A link inside the modal waits until the modal has closed
        const delay = link.closest(".modal") ? 400 : 0;
        setTimeout(function () {
            const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
            window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });
        }, delay);
    });
});

// ===== Behaviour 4: highlight the nav link of the section on screen =====
const sections = document.querySelectorAll("#home, #about, #rooms, #contact");

function setActiveLink(id) {
    navLinks.forEach(function (link) {
        const isCurrent = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", isCurrent);
        if (isCurrent) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

// The section that crosses the middle of the screen becomes the active one
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) { setActiveLink(entry.target.id); }
    });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(function (section) { observer.observe(section); });

// ===== Behaviour 5: "Book" buttons choose the room in the form =====
document.querySelectorAll(".book-btn").forEach(function (button) {
    button.addEventListener("click", function () {
        document.getElementById("roomType").value = button.dataset.room;
    });
});

// ===== Behaviour 6: the check-in date cannot be in the past =====
const checkIn = document.getElementById("checkIn");
const today = new Date();
// Build yyyy-mm-dd from local time (toISOString would use UTC)
checkIn.min = today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

// ===== Behaviour 7: form validation and success alert =====
const form = document.getElementById("enquiryForm");
const success = document.getElementById("formSuccess");

form.addEventListener("submit", function (event) {
    event.preventDefault();                                        // this is a front-end demo, nothing is sent
    if (!form.checkValidity()) {
        event.stopPropagation();
        success.classList.add("d-none");
        form.classList.add("was-validated");                       // shows the invalid-feedback messages
        return;
    }
    // Valid: show the success alert and clear the form
    form.reset();
    form.classList.remove("was-validated");
    success.classList.remove("d-none");
    success.scrollIntoView({ behavior: "smooth", block: "center" });
});
