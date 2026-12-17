// Feature 1: dark/light theme that is remembered between visits
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

function setTheme(theme) {
  root.dataset.theme = theme;
  themeBtn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", theme === "dark");
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (e) {}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
setTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", function () {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Feature 2: menu toggle for the mobile view
const menuBtn = document.getElementById("menu-toggle");
const nav = document.getElementById("site-nav");

menuBtn.addEventListener("click", function () {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

// Feature 3: product filter (products page only)
const filterButtons = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".card");
const filterStatus = document.getElementById("filter-status");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const type = button.dataset.filter;
    let shown = 0;

    cards.forEach(function (card) {
      const match = type === "all" || card.dataset.category === type;
      card.hidden = !match;
      if (match) shown++;
    });

    filterButtons.forEach(function (b) {
      const active = b === button;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", active);
    });

    filterStatus.textContent = "Showing " + shown + (shown === 1 ? " product." : " products.");
  });
});

// Feature 4: form validation (contact page only)
const form = document.getElementById("order-form");

if (form) {
  // Each rule returns true if the value is fine, or an error message
  const rules = {
    name: function (v) { return v.trim().length >= 2 || "Enter your name (at least 2 letters)."; },
    phone: function (v) { return /^\+?[0-9 ]{9,15}$/.test(v.trim()) || "Enter a phone number with 9 to 15 digits."; },
    message: function (v) { return v.trim().length >= 10 || "Write at least 10 characters about your order."; }
  };

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    let allGood = true;

    for (const field in rules) {
      const input = form.elements[field];
      const error = document.getElementById(field + "-error");
      const result = rules[field](input.value);

      if (result === true) {
        error.textContent = "";
        input.removeAttribute("aria-invalid");
      } else {
        error.textContent = result;
        input.setAttribute("aria-invalid", "true");
        allGood = false;
      }
    }

    const message = document.getElementById("form-status");
    if (allGood) {
      message.textContent = "Thank you, " + document.getElementById("name").value.trim() + "! Tina will contact you soon.";
      form.reset();
    } else {
      message.textContent = "Please fix the highlighted fields.";
    }
  });
}
