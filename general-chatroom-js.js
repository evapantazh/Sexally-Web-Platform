document.addEventListener("DOMContentLoaded", function() {
    const messagesContainer = document.querySelector(".messages");
    const nicknameForm = document.getElementById("nickname-form");
    const messageForm = document.getElementById("message-form");
    const messageInput = document.getElementById("message-input");

    let nickname = "";

    // Display a message in the chat
    function displayMessage(user, message) {
        const messageElement = document.createElement("div");
        messageElement.classList.add("message");
        messageElement.innerHTML = `<strong>${user}:</strong> ${message}`;
        messagesContainer.appendChild(messageElement);
    }

    // Handle the submission of the nickname form
    nicknameForm.addEventListener("submit", function(event) {
        event.preventDefault();
        nickname = document.getElementById("nickname-input").value.trim();
        if (nickname === "") {
            alert("Please enter a nickname to participate in the discussion.");
        } else {
            nicknameForm.style.display = "none";
            messageForm.style.display = "block";
            // Display stored messages
            displayStoredMessages();
            // Display welcome message if not displayed before
            if (!localStorage.getItem("welcomeMessageDisplayed")) {
                displayMessage("Lovebud", `Hello, ${nickname}! Welcome to the chatroom.`);
                localStorage.setItem("welcomeMessageDisplayed", true);
            }
        }
    });

    // Handle the submission of the message form
    messageForm.addEventListener("submit", function(event) {
        event.preventDefault();
        const message = messageInput.value.trim();
        if (message !== "") {
            displayMessage(nickname, message);
            saveMessage(nickname, message);
            messageInput.value = "";
        }
    });

    // Display stored messages from local storage
    function displayStoredMessages() {
        let storedMessages = JSON.parse(localStorage.getItem("chatMessages")) || [];
        storedMessages.forEach(({ user, message }) => {
            displayMessage(user, message);
        });
    }

    // Save message to local storage
    function saveMessage(user, message) {
        let storedMessages = JSON.parse(localStorage.getItem("chatMessages")) || [];
        storedMessages.push({ user, message });
        localStorage.setItem("chatMessages", JSON.stringify(storedMessages));
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    menuToggle.addEventListener('click', function() {
        menu.classList.toggle('active');
    });
});
