document.addEventListener("DOMContentLoaded", function() {
    // Form validation for journal creation and editing
    const journalForm = document.getElementById("journalForm");
    if (journalForm) {
        journalForm.addEventListener("submit", function(event) {
            let valid = true;

            // Validate destination
            const destination = document.getElementById("destination");
            if (!destination.value) {
                valid = false;
                destination.classList.add("is-invalid");
            } else {
                destination.classList.remove("is-invalid");
            }

            // Validate arrival date
            const arrivalDate = document.getElementById("arrivalDate");
            if (!arrivalDate.value) {
                valid = false;
                arrivalDate.classList.add("is-invalid");
            } else {
                arrivalDate.classList.remove("is-invalid");
            }

            // Validate departure date
            const departureDate = document.getElementById("departureDate");
            if (!departureDate.value || new Date(departureDate.value) <= new Date(arrivalDate.value)) {
                valid = false;
                departureDate.classList.add("is-invalid");
            } else {
                departureDate.classList.remove("is-invalid");
            }

            // Validate experience
            const experience = document.getElementById("experience");
            if (!experience.value) {
                valid = false;
                experience.classList.add("is-invalid");
            } else {
                experience.classList.remove("is-invalid");
            }

            // Validate rating
            const rating = document.getElementById("rating");
            if (rating.value < 1 || rating.value > 5) {
                valid = false;
                rating.classList.add("is-invalid");
            } else {
                rating.classList.remove("is-invalid");
            }

            // Prevent form submission if validation fails
            if (!valid) {
                event.preventDefault();
            }
        });
    }
});