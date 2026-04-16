// Credentials for demo
const VALID_USERNAME = 'dhanush';
const VALID_PASSWORD = '12345';

// Get form elements
const loginForm = document.getElementById('loginForm');
const errorMessage = document.getElementById('errorMessage');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

// Form submission handler
loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Clear previous error messages
    errorMessage.textContent = '';
    
    // Get input values
    const username = usernameInput.value.trim();
    const password = passwordInput.value;
    
    // Validate credentials
    if (username === VALID_USERNAME && password === VALID_PASSWORD) {
        // Store username in sessionStorage for the welcome page
        sessionStorage.setItem('loggedInUser', username);
        
        // Redirect to welcome page
        window.location.href = 'welcome.html';
    } else {
        // Show error message
        errorMessage.textContent = 'Invalid User ID or Password. Please try again.';
        
        // Clear password field
        passwordInput.value = '';
        
        // Focus on username field
        usernameInput.focus();
    }
});

// Clear error message when user starts typing
usernameInput.addEventListener('input', function() {
    errorMessage.textContent = '';
});

passwordInput.addEventListener('input', function() {
    errorMessage.textContent = '';
});
