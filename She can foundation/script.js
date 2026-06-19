// ============================
// HAMBURGER MENU
// ============================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

// Close menu after clicking any link

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


// ============================
// POPUP FORM
// ============================

const popup = document.getElementById("popup");

const openForm = document.getElementById("openForm");

const closeForm = document.getElementById("closeForm");

openForm.addEventListener("click", () => {

    popup.style.display = "flex";

});

closeForm.addEventListener("click", () => {

    popup.style.display = "none";

});

// Close popup when clicking outside

window.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.style.display = "none";

    }

});


// ============================
// FORM SUBMIT
// ============================

const volunteerForm = document.getElementById("volunteerForm");

volunteerForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("Submission Successful!");

    volunteerForm.reset();

    popup.style.display = "none";

});


// ============================
// SMOOTH ACTIVE NAVIGATION
// ============================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active-link");

        }

    });

});


// ============================
// SCROLL REVEAL ANIMATION
// ============================

const revealElements = document.querySelectorAll(

    ".hero-text, .hero-image, .about, .image-section, .join"

);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            element.style.opacity = "1";

            element.style.transform = "translateY(0)";

            element.style.transition = "0.8s ease";

        }

    });

}

// Initial State

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform = "translateY(50px)";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();