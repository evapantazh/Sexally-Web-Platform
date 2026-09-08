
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
    const navLinks = document.querySelectorAll('nav a');
    const quizzes = document.querySelectorAll('.quiz');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const topic = link.dataset.topic;
            quizzes.forEach(quiz => {
                if (quiz.classList.contains(topic)) {
                    quiz.style.display = 'block';
                } else {
                    quiz.style.display = 'none';
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('nav a');
    const quizzes = document.querySelectorAll('.quiz');

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const topic = link.dataset.topic;

            quizzes.forEach(quiz => {
                if (topic === 'all' || quiz.classList.contains(topic)) {
                    quiz.style.display = 'block';
                } else {
                    quiz.style.display = 'none';
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });
});
