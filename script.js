console.log("JS connected!");
// selecting elements
const cards = document.querySelectorAll(".card");
const buttons = document.querySelectorAll(".btn");

cards.forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});

buttons.forEach(button => {
    button.addEventListener("click", () => {
        alert("Card action coming soon 🚀");
    });
});

const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
});