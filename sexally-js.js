/*document.addEventListener("DOMContentLoaded", function() {
    var form = document.querySelector("#contact form"); 
    var successMessage = document.getElementById("success-message");

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        setTimeout(function() {
            form.style.display = "none";
            successMessage.classList.remove("hidden");
        }, 1000); 
    });
});

*/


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




document.addEventListener("DOMContentLoaded", function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    function toggleMenu() {
        menu.classList.toggle('active');
    }
    menuToggle.addEventListener('click', function() {
        toggleMenu();
    });

    function updateUserToggle() {
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (loggedInUser) {
            const userToggle = document.getElementById('userToggle');
            userToggle.innerHTML = `<span>Welcome back, ${loggedInUser}</span>`; 
        }
    }

    updateUserToggle();

    const userToggle = document.getElementById('userToggle');
    userToggle.addEventListener('click', function() {
    });

    function clearLocalStorage() {
        localStorage.removeItem('loggedInUser');
    }
    
    function login(username) {
        
        clearLocalStorage();
        localStorage.setItem('loggedInUser', username);
        updateUserToggle();
        window.location.href = 'homepage.html';
    }
    
    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();
        var loginUsername = document.getElementById('loginUsername').value;
        var loginPassword = document.getElementById('loginPassword').value;
        var users = {};
        if (localStorage.getItem('users')) {
            users = JSON.parse(localStorage.getItem('users'));
        }
        if (!users.hasOwnProperty(loginUsername)) {
            alert('Invalid username. Please try again.');
            return;
        }
        if (users[loginUsername].password !== loginPassword) {
            alert('Invalid password. Please try again.');
            return;
        }
        login(loginUsername);
    });
});

document.addEventListener("DOMContentLoaded", function() {
    var questions = document.querySelectorAll('#faq dt');

    questions.forEach(function(question) {
        question.addEventListener('click', function() {
            question.classList.toggle('active');
            var answer = question.nextElementSibling;
            answer.classList.toggle('active');
        });
    });
});


document.addEventListener("DOMContentLoaded", function() {
    var signupBtn = document.getElementById("signupBtn");
    var loginBtn = document.getElementById("loginBtn");
    var signupFormSection = document.getElementById("signupForm");
    var loginFormSection = document.getElementById("loginForm");
    var signOutBtn = document.getElementById("signOutBtn"); 


    signupBtn.addEventListener("click", function(event) {
        event.preventDefault();
        toggleFormVisibility(signupFormSection);
    });

    // Add event listener to the "Log In" button
    loginBtn.addEventListener("click", function(event) {
        event.preventDefault(); 
        toggleFormVisibility(loginFormSection);
    });

 function toggleFormVisibility(section) {
        if (section.style.display === 'block') {
            section.style.display = 'none'; 
        } else {
            if (section === signupFormSection) {
                loginFormSection.style.display = 'none';
            } else {
                signupFormSection.style.display = 'none';
            }
            section.style.display = 'block';
        }
    }


   
    document.getElementById('signupForm').addEventListener('submit', function(event) {
        event.preventDefault();
        var username = document.getElementById('username').value;
        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;

        var users = {};
        if (localStorage.getItem('users')) {
            users = JSON.parse(localStorage.getItem('users'));
        }

        if (users.hasOwnProperty(username)) {
            alert('Username is already in use. Please choose another username.');
            return;
        }

        users[username] = { email: email, password: password };
        localStorage.setItem('users', JSON.stringify(users));

        alert('You have successfully signed up! Please log in to continue.'); 
        signupFormSection.style.display = 'none';

        window.location.href = 'homepage.html';
    });

    document.getElementById('loginForm').addEventListener('submit', function(event) {
        event.preventDefault();
        var loginUsername = document.getElementById('loginUsername').value;
        var loginPassword = document.getElementById('loginPassword').value;

        var users = {};
        if (localStorage.getItem('users')) {
            users = JSON.parse(localStorage.getItem('users'));
        }

        if (!users.hasOwnProperty(loginUsername)) {
            alert('Invalid username. Please try again.');
            return;
        }

        if (users[loginUsername].password !== loginPassword) {
            alert('Invalid password. Please try again.');
            return;
        }

        localStorage.setItem('loggedInUser', loginUsername);
        alert('You have successfully logged in!');
        loginFormSection.style.display = 'none';

        window.location.href = 'homepage.html'; 
    });
});

 signOutBtn.addEventListener("click", function(event) {
        event.preventDefault();
	window.location.href = 'sexally-html.html';

    });

