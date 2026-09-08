document.addEventListener("DOMContentLoaded", function() {
    var form = document.getElementById("newsletter-form"); 
    var successMessage = document.getElementById("newsletter-success");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        setTimeout(function() {
            form.style.display = "none";
            successMessage.classList.remove("hidden");
        }, 1000); 
    });
});
