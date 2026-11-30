
// ================================
// 1. REVEAL SECTIONS ON SCROLL
// ================================

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    observer.observe(section);
});


// ================================
// 2. NAVIGATION ACTIVE LINK
// ================================

const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    document.querySelectorAll("main section").forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }
    });
});


// ================================
// 3. FOOTER CURRENT YEAR
// ================================

const footerText = document.querySelector("footer p");

if (footerText) {
    footerText.textContent =
        `© ${new Date().getFullYear()} Kasturi Abhilash. All rights reserved.`;
}


// ================================
// 4. HERO TEXT ANIMATION
// ================================

const heroHeading = document.querySelector(".hero h1");

if (heroHeading) {
    heroHeading.classList.add("animated-heading");
}
