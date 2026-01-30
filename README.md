# Telecaller Authentication System

A modern, responsive authentication frontend with animated UI and full backend integration for login, signup, password reset, and OTP verification.

## Features

- ✨ **Modern UI**: Animated bubble background, smooth transitions, and micro-interactions
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- 🔐 **Complete Auth Flow**: Login, Signup, Forgot Password, OTP Verification, Reset Password
- 🎨 **Accessible**: ARIA labels, keyboard navigation, and screen reader support
- ⚡ **Performance**: Optimized animations with `prefers-reduced-motion` support
- 🔔 **Toast Notifications**: Beautiful success/error notifications
- 🎯 **Auto-focus OTP**: Smart 6-digit OTP input with auto-navigation

## Project Structure

```
Telecaller/
├── public/
│   ├── assets/
│   │   ├── api.js          # API helper functions
│   │   ├── toast.js         # Toast notification system
│   │   └── otp.js           # OTP input handler
│   ├── styles.css           # Shared styles with animations
│   ├── login.html           # Login page
│   ├── signup.html          # Signup page
│   ├── forgot-password.html # Forgot password page
│   ├── otp.html             # OTP verification page
│   └── reset-password.html  # Reset password page
├── models/
│   ├── User.js              # User model
│   └── OTP.js               # OTP model
├── app.js                   # Express server with API endpoints
├── package.json
└── README.md
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/telecaller

# Session Secret (generate a random string)
SESSION_SECRET=your-super-secret-session-key-here

# Email Configuration (Optional - for password reset)
EMAIL=your-email@gmail.com
EMAIL_PASSWORD=your-app-specific-password
```

**Note**: 
- For Gmail, you'll need to use an [App Password](https://support.google.com/accounts/answer/185833) instead of your regular password
- If email credentials are not set, the system will gracefully handle it and show appropriate messages

### 3. Start the Server

```bash
node app.js
```

The server will start on `http://localhost:3000`

## API Endpoints

### Authentication Endpoints

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/signup` | `{ email, password }` | Create a new account |
| POST | `/login` | `{ email, password }` | Login to account |
| POST | `/forgot-password` | `{ email }` | Request password reset OTP |
| POST | `/verify-otp` | `{ email, otp }` | Verify OTP code |
| POST | `/reset-password` | `{ email, password }` | Reset password after OTP verification |

### Response Format

**Success (200):**
```json
{
  "message": "Success message"
}
```

**Error (4xx/5xx):**
```json
{
  "message": "Error message"
}
```

## Frontend Configuration

### Changing API Base URL

If your frontend and backend are on different domains, update the API base URL in `public/assets/api.js`:

```javascript
// Change this line:
const API_BASE_URL = window.location.origin;

// To your backend URL:
const API_BASE_URL = 'http://localhost:3000';
// or
const API_BASE_URL = 'https://your-backend-domain.com';
```

## Testing the Flow

### 1. Sign Up

1. Navigate to `http://localhost:3000/signup`
2. Enter email and password (min 6 characters)
3. Confirm password
4. Click "Create Account"
5. You should be redirected to the login page

### 2. Login

1. Navigate to `http://localhost:3000/login`
2. Enter your credentials
3. Click "Sign In"
4. You should be redirected to the dashboard (if it exists)

### 3. Forgot Password Flow

1. Navigate to `http://localhost:3000/forgot-password`
2. Enter your email address
3. Click "Send Reset Code"
4. **If email is configured**: Check your email for the 6-digit code
5. **If email is not configured**: You'll see a message that email service is unavailable
6. You'll be redirected to the OTP page

### 4. OTP Verification

1. On the OTP page, enter the 6-digit code
2. The input auto-focuses and moves to the next field
3. Click "Verify Code"
4. If valid, you'll be redirected to the reset password page

### 5. Reset Password

1. Enter your new password (min 6 characters)
2. Confirm the password
3. Click "Reset Password"
4. You'll be redirected to the login page

## Email Configuration

### Gmail Setup

1. Enable 2-Step Verification on your Google Account
2. Generate an App Password:
   - Go to [Google Account Settings](https://myaccount.google.com/)
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
3. Use this app password in your `.env` file as `EMAIL_PASSWORD`

### Other Email Providers

You can modify the nodemailer configuration in `app.js` to use other providers:

```javascript
transporter = nodemailer.createTransport({
  host: 'smtp.your-provider.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
});
```

## Graceful Fallback

If email sending is disabled (no credentials or service unavailable):

- The `/forgot-password` endpoint will return a 503 status
- The frontend will show a clear message: "Email service is currently unavailable"
- Users are informed to contact support or try again later

## Customization

### Colors

Edit CSS variables in `public/styles.css`:

```css
:root {
  --primary: #6366f1;        /* Primary color */
  --primary-dark: #4f46e5;   /* Darker primary */
  --success: #10b981;        /* Success color */
  --error: #ef4444;          /* Error color */
  /* ... */
}
```

### Animation Speed

Adjust bubble animation duration in `public/styles.css`:

```css
.bubble {
  animation: float 20s infinite ease-in-out; /* Change 20s to your preference */
}
```

### OTP Expiration

Change OTP expiration time in `app.js`:

```javascript
const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
```

## Browser Compatibility

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Security Notes

- Passwords are hashed using bcrypt (10 rounds)
- OTPs expire after 10 minutes
- OTPs are auto-deleted after expiration (MongoDB TTL index)
- Session-based authentication
- Email verification required for password reset
- OTP verification must be completed within 30 minutes

## Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env` is correct
- Verify MongoDB is accessible

### Email Not Sending

- Check email credentials in `.env`
- For Gmail, ensure you're using an App Password
- Check console logs for email errors
- Verify transporter is initialized (check server logs)

### OTP Not Working

- Check MongoDB connection
- Verify OTP model is created correctly
- Check server logs for errors
- Ensure OTP hasn't expired (10 minutes)

### Frontend Not Loading

- Ensure server is running on port 3000
- Check browser console for errors
- Verify static files are being served from `/public`
- Check network tab for failed requests

## Development

### Adding New Pages

1. Create HTML file in `public/`
2. Link to `styles.css`
3. Include necessary scripts from `assets/`
4. Add route in `app.js` if needed

### Adding New API Endpoints

1. Add endpoint in `app.js`
2. Add corresponding function in `public/assets/api.js`
3. Update frontend to use new endpoint

## License

ISC

## Support

For issues or questions, check the console logs and ensure all environment variables are set correctly.

