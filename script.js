const button = document.getElementById("exploreBtn");

button.addEventListener("click", function() {
    document.getElementById("events").scrollIntoView({
        behavior: "smooth"
    });
});
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    alert("Thank you! Your message has been received.");

    contactForm.reset();
});
const eventButtons = document.querySelectorAll(".event-btn");

const eventModal = document.getElementById("eventModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");

eventButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const eventCard = button.parentElement;

        const eventName = eventCard.querySelector("h3").textContent;
        const eventDescription = eventCard.querySelector("p").textContent;

        modalTitle.textContent = eventName;
        modalDescription.textContent = eventDescription;

        eventModal.style.display = "block";
    });
});
const closeModal = document.getElementById("closeModal");

closeModal.addEventListener("click", function() {
    eventModal.style.display = "none";
});
const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeBtn.textContent = "☀️ Light Mode";
    } else {
        themeBtn.textContent = "🌙 Dark Mode";
    }
});