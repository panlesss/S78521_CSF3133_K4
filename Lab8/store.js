// ===== TechZone Gadget Store - store.js =====
// Runs after Bootstrap's bundle, so the global "bootstrap" object is available.

// ----- Cart data: every item is { name, price, qty } -----
let cart = [];

// ----- Elements -----
const cartCount = document.getElementById("cartCount");       // badge on the navbar button
const cartList = document.getElementById("cartList");         // list inside the modal
const cartEmpty = document.getElementById("cartEmpty");       // "Your cart is empty." message
const cartTotal = document.getElementById("cartTotal");
const toastEl = document.getElementById("cartToast");
const toastBody = document.getElementById("toastBody");

// Format a number as money, for example 39 -> "RM 39.00"
function formatRM(amount) {
    return "RM " + amount.toFixed(2);
}

// ===== Redraw the badge, the modal list and the total =====
function updateCart() {
    let count = 0;
    let total = 0;
    cartList.innerHTML = "";                                   // clear the old list

    cart.forEach(function (item) {
        count += item.qty;
        total += item.price * item.qty;

        // One list row per product: "Name x qty" on the left, line total on the right
        const row = document.createElement("li");
        row.className = "list-group-item d-flex justify-content-between align-items-center";

        const label = document.createElement("span");
        label.textContent = item.name + " x " + item.qty;

        const amount = document.createElement("span");
        amount.textContent = formatRM(item.price * item.qty);

        row.appendChild(label);
        row.appendChild(amount);
        cartList.appendChild(row);
    });

    cartCount.textContent = count;
    cartTotal.textContent = formatRM(total);
    cartEmpty.classList.toggle("d-none", cart.length > 0);     // hide the message when there are items
}

// ===== Add to Cart buttons: counter badge, modal list and toast =====
document.querySelectorAll(".add-to-cart").forEach(function (button) {
    button.addEventListener("click", function () {
        const name = button.dataset.name;
        const price = parseFloat(button.dataset.price);

        // If the product is already in the cart, add one more; otherwise add a new row
        const existing = cart.find(function (item) { return item.name === name; });
        if (existing) {
            existing.qty++;
        } else {
            cart.push({ name: name, price: price, qty: 1 });
        }
        updateCart();

        // Toast confirming this item
        toastBody.textContent = name + " was added to your cart.";
        bootstrap.Toast.getOrCreateInstance(toastEl).show();
    });
});

// ===== Clear cart button inside the modal =====
document.getElementById("clearCart").addEventListener("click", function () {
    cart = [];
    updateCart();
});

// ===== Smooth scrolling that stops below the sticky navbar =====
const navbar = document.querySelector(".navbar");
document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const id = link.getAttribute("href");
        const target = id.length > 1 ? document.querySelector(id) : null;
        if (!target) { return; }
        event.preventDefault();
        const top = target.getBoundingClientRect().top + window.scrollY - navbar.offsetHeight;
        window.scrollTo({ top: Math.max(top, 0), behavior: "smooth" });

        // Close the mobile menu after a tap
        const menu = document.getElementById("menu");
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// ===== Contact form: Bootstrap validation and a success alert =====
const form = document.getElementById("contactForm");
const success = document.getElementById("formSuccess");
form.addEventListener("submit", function (event) {
    event.preventDefault();                                    // front-end demo, nothing is sent
    if (!form.checkValidity()) {
        success.classList.add("d-none");
        form.classList.add("was-validated");                   // shows the invalid-feedback messages
        return;
    }
    form.reset();
    form.classList.remove("was-validated");
    success.classList.remove("d-none");
});

// Show the starting state (empty cart)
updateCart();
