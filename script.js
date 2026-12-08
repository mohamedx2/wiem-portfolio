// ===== 1. Light / dark theme =====
const themeBtn = document.getElementById("themeBtn");

// If the visitor chose "light" last time, use it again
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeBtn.textContent = "☾";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.textContent = "☾";
    localStorage.setItem("theme", "light");
  } else {
    themeBtn.textContent = "☀";
    localStorage.setItem("theme", "dark");
  }
});


// ===== 2. Curriculum tabs (Year 1 / Year 2) =====
const tabs = document.querySelectorAll(".tab");

tabs.forEach(function (tab) {
  tab.addEventListener("click", function () {
    // Remove "active" from all tabs, then add it to the clicked one
    tabs.forEach(function (t) {
      t.classList.remove("active");
    });
    tab.classList.add("active");

    // Hide both lists, then show the chosen year
    document.getElementById("year1").classList.add("hidden");
    document.getElementById("year2").classList.add("hidden");
    document.getElementById(tab.dataset.year).classList.remove("hidden");
  });
});


// ===== 3. "Back to top" button =====
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function () {
  // Show the button only after scrolling down 400 pixels
  if (window.scrollY > 400) {
    toTop.style.display = "block";
  } else {
    toTop.style.display = "none";
  }
});


// ===== 4. Image popup (modal) for the attestations =====
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const modalCaption = document.getElementById("modalCaption");

// Open: copy the clicked image into the popup
document.querySelectorAll(".cert").forEach(function (img) {
  img.addEventListener("click", function () {
    // Use the bigger photo if the image has data-full, otherwise the image itself
    modalImg.src = img.dataset.full || img.src;
    modalCaption.textContent = img.alt;
    modal.classList.remove("hidden");
  });
});

// Close with the ✕ button
document.getElementById("modalClose").addEventListener("click", function () {
  modal.classList.add("hidden");
});

// Close when clicking the dark background (not the image)
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.add("hidden");
  }
});

// Close with the Escape key
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    modal.classList.add("hidden");
  }
});


// ===== 5. Contact form =====
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Check that every field is filled
  if (name === "" || email === "" || message === "") {
    formMsg.textContent = "Please fill in all fields.";
    formMsg.style.color = "red";
    return;
  }

  // Very simple email check
  if (!email.includes("@")) {
    formMsg.textContent = "Please enter a valid email.";
    formMsg.style.color = "red";
    return;
  }

  // Open the visitor's email app with the message ready
  window.location.href =
    "mailto:wiemsaidi28@gmail.com" +
    "?subject=" + encodeURIComponent("Message from " + name) +
    "&body=" + encodeURIComponent(message + "\n\nFrom: " + email);

  formMsg.textContent = "Thank you " + name + "! Your email app is opening.";
  formMsg.style.color = "lightgreen";
  form.reset();
});
