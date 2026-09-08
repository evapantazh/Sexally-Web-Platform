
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


document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    menuToggle.addEventListener('click', function(event) {
        event.stopPropagation(); 

        menu.classList.toggle('active');
    });

    document.addEventListener('click', function(event) {
        if (!menu.contains(event.target) && !menuToggle.contains(event.target)) {
            menu.classList.remove('active');
        }
    });

    const navLinks = document.querySelectorAll('nav a');
    const articles = document.querySelectorAll('.article');

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {

            const topic = link.dataset.topic;

            articles.forEach(article => {
                if (topic === 'all' || article.classList.contains(topic)) {
                    article.style.display = 'block';
                } else {
                    article.style.display = 'none';
                }
            });
        });
    });
});