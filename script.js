const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById('name').value;
    let email = document.getElementById('email').value;
    let phone = document.getElementById('phone').value;

    if (name === "" || email === "" || phone === "") {
        alert("Please fill in all fields.");
        return;
    }
    if (!email.includes("@")) {
        alert("Please enter a valid email address.");
        return;
    }
    if (phone.length < 10) {
        alert("Please enter a valid phone number.");
        return;
    }

    alert("Form submitted successfully!");
    form.reset();
    
});
