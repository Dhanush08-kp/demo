# Login & Welcome Page Project

A simple web-based login application with a welcome page.

## Project Structure

- `index.html` - Login page
- `welcome.html` - Welcome page (shown after successful login)
- `styles.css` - Styling for both pages
- `script.js` - Login form validation and handling
- `welcome.js` - Welcome page functionality and logout

## How to Use

1. **Open the project**: Open `index.html` in your web browser
2. **Login with demo credentials**:
   - User ID: `dhanush`
   - Password: `12345`
3. **Welcome page**: After successful login, you'll be redirected to the welcome page showing your user information
4. **Logout**: Click the "Logout" button to return to the login page

## Features

- Clean and modern UI with gradient backgrounds
- Form validation with error messages
- Session-based authentication
- Displays login time on welcome page
- Responsive design that works on all devices
- Logout functionality

## How It Works

1. The login form validates the entered credentials against hardcoded values
2. If credentials are correct, the username is stored in the browser's session storage
3. The welcome page checks for the session and displays user information
4. If no session exists, the user is automatically redirected to the login page
5. The logout button clears the session and returns to the login page

## Credentials

- **User ID**: dhanush
- **Password**: 12345
