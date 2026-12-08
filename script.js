// Switch between dark and light colors
function toggleTheme() {
  document.body.classList.toggle("light");
}

// Show the courses of one year and hide the other
function showYear(year, button) {
  document.getElementById("year1").hidden = (year !== "year1");
  document.getElementById("year2").hidden = (year !== "year2");

  // Move the pink "active" color to the clicked button
  document.querySelector(".tab.active").classList.remove("active");
  button.classList.add("active");
}

// Show a big image in the popup
function openPopup(imagePath) {
  document.getElementById("popupImg").src = imagePath;
  document.getElementById("popup").style.display = "flex";
}

// Hide the popup
function closePopup() {
  document.getElementById("popup").style.display = "none";
}

// Open the visitor's email app with the message ready to send
function sendMessage(event) {
  event.preventDefault(); // don't reload the page

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  window.location.href = "mailto:wiemsaidi28@gmail.com"
    + "?subject=" + encodeURIComponent("Message from " + name)
    + "&body=" + encodeURIComponent(message);
}
