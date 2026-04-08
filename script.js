function sendMessage() {
    // Get the input element and chat box
    const inputField = document.getElementById("chat-input");
    const chatBox = document.getElementById("chat-box");
    
    // Get the message text
    const messageText = inputField.value.trim();
    
    // Check if the input is not empty
    if (messageText !== "") {
        // Create a new message div
        const newMessageDiv = document.createElement("div");
        newMessageDiv.className = "message";
        
        // In a real app, the username comes from the logged-in session (RDS).
        // Here, we simulate a guest user.
        newMessageDiv.innerHTML = `<strong>GuestUser:</strong> ${messageText}`;
        
        // Add the new message to the chat box
        chatBox.appendChild(newMessageDiv);
        
        // Clear the input field
        inputField.value = "";
        
        // Auto-scroll to the bottom of the chat
        chatBox.scrollTop = chatBox.scrollHeight;

        // **AWS ARCHITECTURE NOTE:** // In a fully built backend, this is where JavaScript would send a POST request 
        // through your Application Load Balancer to your EC2 instances to save 
        // the chat message in Amazon ElastiCache or RDS!
    }
}

// Allow pressing "Enter" to send a message
document.getElementById("chat-input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});