
// Contact Form Validation

let form = document.getElementById("contactForm");

if (form) {
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get input values
        let name = document.getElementById("contactName").value.trim();
        let email = document.getElementById("contactEmail").value.trim();
        let phone = document.getElementById("contactPhone").value.trim();
        let subject = document.getElementById("contactSubject").value.trim();
        let message = document.getElementById("contactMessage").value.trim();

        // Get error elements
        let nameError = document.getElementById("nameError");
        let emailError = document.getElementById("emailError");
        let phoneError = document.getElementById("phoneError");
        let subjectError = document.getElementById("subjectError");
        let messageError = document.getElementById("messageError");

        // Regular Expressions
        let reg = /^[a-zA-Z\s]+$/;
        let emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
        let phoneReg = /^03[0-9]{9}$/;
        let subreg = /^[a-zA-Z0-9\s]+$/;

        // Name Validation
        if (name === "") {
            nameError.innerText = "Name is required";
        } else if (!reg.test(name)) {
            nameError.innerText = "Enter a valid name";
        } else {
            nameError.innerText = "";
        }

        // Email Validation
        if (email === "") {
            emailError.innerText = "Email is required";
        } else if (!emailReg.test(email)) {
            emailError.innerText = "Enter a valid email with @";
        } else {
            emailError.innerText = "";
        }

        // Phone Validation (Optional)
        if (phone !== "" && !phoneReg.test(phone)) {
            phoneError.innerText = "Enter a valid Pakistani number (03XXXXXXXXX)";
        } else {
            phoneError.innerText = "";
        }

        // Subject Validation
        if (subject === "") {
            subjectError.innerText = "Subject is required";
        } else if (!subreg.test(subject)) {
            subjectError.innerText = "Subject must contain only letters and numbers";
        } else {
            subjectError.innerText = "";
        }

        // Message Validation
        if (message.length < 10) {
            messageError.innerText = "Message must be at least 10 characters";
        } else if (message.length > 500) {
            messageError.innerText = "Message cannot exceed 500 characters";
        } else {
            messageError.innerText = "";
        }

        // Check All Fields
        if (
            name !== "" && reg.test(name) &&
            emailReg.test(email) &&
            (phone === "" || phoneReg.test(phone)) &&
            subject !== "" && subreg.test(subject) &&
            message.length >= 10 && message.length <= 500
        ) {
alert("Your query has been submitted successfully!");
queryForm.reset();

            // Form successfully validated
            // Yahan baad mein form submit karne ka code add kar sakte hain.
        } else {
            console.log("Form Invalid");
        }

    });
}



