let queryForm = document.getElementById("queryForm");

if (queryForm) {
    queryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        // Get input values
        let visitorName = document.getElementById("visitorName").value.trim();
        let visitorEmail = document.getElementById("visitorEmail").value.trim();
        let zoneSelect = document.getElementById("zoneSelect").value.trim();
        let queryTopic = document.getElementById("queryTopic").value.trim();
        let queryMessage = document.getElementById("queryMessage").value.trim();

        // Get error elements
        let visitorNameError = document.getElementById("visitorNameError");
        let visitorEmailError = document.getElementById("visitorEmailError");
        let zoneSelectError = document.getElementById("zoneSelectError");
        let queryTopicError = document.getElementById("queryTopicError");
        let queryMessageError = document.getElementById("queryMessageError");

        // Regular Expressions
        let nameReg = /^[a-zA-Z\s]+$/;
        let emailReg = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        // Name Validation
        if (visitorName === "") {
            visitorNameError.innerText = "Name is required";
        } else if (!nameReg.test(visitorName)) {
            visitorNameError.innerText = "Enter a valid name";
        } else {
            visitorNameError.innerText = "";
        }

        // Email Validation
        if (visitorEmail === "") {
            visitorEmailError.innerText = "Email is required";
        } else if (!emailReg.test(visitorEmail)) {
            visitorEmailError.innerText = "Enter a valid email with @";
        } else {
            visitorEmailError.innerText = "";
        }

        // Zone validation
        if (zoneSelect === "") {
            zoneSelectError.innerText = "Please select a zone"
        } else {
            zoneSelectError.innerText = "";
        }

        // Query topic

        if (queryTopic === "") {
            queryTopicError.innerText = "Please select a query topic"
        } else {
            queryTopicError.innerText = ""
        }

        // Message Validation

        if (queryMessage === "") {
            queryMessageError.innerText = " Message is required"
        }
        else if (queryMessage.length < 10) {
            queryMessageError.innerText = "Message must be at least 10 characters"
        } else {
            queryMessageError.innerText = "";
        }

        // Check All Fields

        if ((visitorName !== "" && nameReg.test(visitorName)) && (visitorEmail !== "" && emailReg.test(visitorEmail)) && zoneSelect !== "" && queryTopic !== "" && (queryMessage !== "" && queryMessage.length >= 10)) {
            alert("Your query has been submitted successfully!");
            queryForm.reset();

        } else {
            console.log("Form Invalid");
        }
    });

}