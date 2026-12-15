
const roles = [
    "ECE Engineering Student",
    "Electronics Enthusiast",
    "Aspiring Electro-Technical Officer",
    "Technology Explorer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typing.textContent = currentRole.substring(0, charIndex);

    let speed = deleting ? 40 : 80;

    if (!deleting && charIndex === currentRole.length) {

        deleting = true;
        speed = 1800;

    } else if (deleting && charIndex === 0) {

        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 300;

    }

    setTimeout(typeEffect, speed);
}

if (typing) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        typing.textContent = roles[0];
    } else {
        typeEffect();
    }
}
// Mobile navigation menu

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".nav-links");

if (menuToggle && mobileMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mobileMenu.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}