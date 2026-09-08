document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });
});

/*
function submitForm(event) {
    event.preventDefault(); // Prevent the default form submission

    // Show the success message
    document.getElementById('success-message').classList.remove('hidden');
}
*/

// the following allows us to check the submitted messages through the console
function submitForm(event) {
    event.preventDefault(); 

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    const formData = {
        name: name,
        email: email,
        message: message
    };

    let formDataArray = JSON.parse(localStorage.getItem('forexperts')) || []; // in case forexperts already exists

    formDataArray.push(formData);
    localStorage.setItem('forexperts', JSON.stringify(formDataArray));
    document.getElementById('success-message').classList.remove('hidden');
}
