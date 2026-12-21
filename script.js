
// =====================================
// VICTOR SIMON - PORTFOLIO INTERACTIONS
// =====================================

// 1. Automatic copyright year

const currentYear = new Date().getFullYear();

const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `
        <p>
            © ${currentYear} Mayamba Victor Simon.
            Built with passion for technology.
        </p>
    `;
}


// 2. Smooth navigation

const navigationLinks = document.querySelectorAll("nav a");

navigationLinks.forEach(link => {

    link.addEventListener("click", function () {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});


// 3. Welcome message in browser console

console.log(
    "Welcome to Mayamba Victor Simon's Professional Portfolio!"
);
