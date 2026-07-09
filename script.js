// ====================================
// Dark Mode Toggle
// ====================================

const themeButton = document.getElementById("themeToggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        themeButton.innerHTML = "☀️ Light Mode";

    } else {

        themeButton.innerHTML = "🌙 Dark Mode";

    }

});

// ====================================
// Typing Animation 
// ====================================

const typingText = document.getElementById("typingText");

const roles = [
    "Full Stack Development Intern @ DevSphere",
    "MERN Stack Developer",
    "DevOps Enthusiast",
    "AI-Assisted Developer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent = currentRole.substring(0, charIndex);

        charIndex++;

        if (charIndex > currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingText.textContent = currentRole.substring(0, charIndex);

        charIndex--;

        if (charIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 40 : 80);

}

typeEffect();

// ====================================
// Live Date & Time
// ====================================

const liveDateTime = document.getElementById("liveDateTime");

function updateDateTime() {

    const now = new Date();

    const options = {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const date = now.toLocaleDateString("en-US", options);

    const time = now.toLocaleTimeString("en-US");

    liveDateTime.innerHTML = `${date}<br>${time}`;

}

updateDateTime();

setInterval(updateDateTime, 1000); 

// ====================================
// Contact Form Validation
// ====================================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const userName = document.getElementById("name").value.trim();
    const userEmail = document.getElementById("email").value.trim();
    const userSubject = document.getElementById("subject").value.trim();
    const userMessage = document.getElementById("message").value.trim();

    if (userName === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter your name.";
        return;
    }

    const namePattern = /^[A-Za-z\s]+$/;

    if (!namePattern.test(userName)) {
        formMessage.style.color = "red";
        formMessage.textContent = "Enter a valid name.";
        return;
    }

    if (userEmail === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter your email.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(userEmail)) {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter a valid email address.";
        return;
    }

    if (userSubject === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "Please enter the subject.";
        return;
    }

    if (userMessage.length < 10) {
        formMessage.style.color = "red";
        formMessage.textContent = "Message should contain at least 10 characters.";
        return;
    } 

    formMessage.style.color = "green";
    formMessage.textContent = "Message submitted successfully!";

    contactForm.reset();

}); 