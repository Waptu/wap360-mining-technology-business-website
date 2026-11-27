
document.addEventListener("DOMContentLoaded", function () {

    // MOBILE NAVIGATION
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Close menu after clicking a navigation link
        navLinks.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navLinks.classList.remove("active");
                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Open navigation menu");
                menuToggle.textContent = "☰";
            });
        });
    }

    // AUTOMATIC COPYRIGHT YEAR
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // CONTACT FORM
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const company = document.getElementById("company").value.trim();
            const mineral = document.getElementById("mineral").value;
            const message = document.getElementById("message").value.trim();

            const companyEmail = "Waptuisrael123@gmail.com";

            const subject = encodeURIComponent(
                "New Business Enquiry - Wap360 Mining Technology"
            );

            const body = encodeURIComponent(
                "NEW ENQUIRY FOR WAP360 MINING TECHNOLOGY\n\n" +
                "Full Name: " + name + "\n" +
                "Email Address: " + email + "\n" +
                "Company Name: " + (company || "Not provided") + "\n" +
                "Mineral of Interest: " + mineral + "\n\n" +
                "Message:\n" + message + "\n\n" +
                "Sent through the Wap360 Mining Technology website."
            );

            window.location.href =
                "mailto:" + companyEmail +
                "?subject=" + subject +
                "&body=" + body;
        });
    }

});
