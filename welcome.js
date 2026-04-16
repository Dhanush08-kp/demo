// Check if user is logged in
window.addEventListener('load', function() {
    const loggedInUser = sessionStorage.getItem('loggedInUser');
    
    // If no user logged in, redirect to login page
    if (!loggedInUser) {
        window.location.href = 'index.html';
        return;
    }
    
    // Display user information
    document.getElementById('userName').textContent = loggedInUser;
    document.getElementById('userId').textContent = loggedInUser;
    
    // Display current login time
    const currentTime = new Date();
    const timeString = currentTime.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
    });
    document.getElementById('loginTime').textContent = timeString;
});

// Logout function
function logout() {
    // Clear session storage
    sessionStorage.removeItem('loggedInUser');
    
    // Redirect to login page
    window.location.href = 'index.html';
}
