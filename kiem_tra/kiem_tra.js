const form = document.getElementById("contact-form");
form.addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("contact-name");
    const phone = document.getElementById("contact-phone");
    const email = document.getElementById("contact-email");

    if (!validateContact(name, phone, email)) {
        return;
    }
});