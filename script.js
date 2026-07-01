// Greeting

const greeting = document.getElementById("greeting");

const hour = new Date().getHours();

if (hour < 12) {
    greeting.innerHTML = "🌞 Good Morning!";
}
else if (hour < 18) {
    greeting.innerHTML = "🌞 Good Afternoon!";
}
else {
    greeting.innerHTML = "🌙 Good Evening!";
}

// Hero Button

const btn = document.getElementById("colorBtn");

btn.onclick = function () {
    btn.style.background = "linear-gradient(to right,#2563eb,#9333ea)";
};

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

