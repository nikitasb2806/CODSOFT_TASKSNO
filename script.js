
// Check whether JavaScript is working

console.log("My Portfolio Website is working!");

// Contact Form Validation

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
    } else {
        alert("Thank you! Your message has been submitted.");
        contactForm.reset();
    }

});
