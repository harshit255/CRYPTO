# Authentication System - Digital Gleam View

## Overview
This project now includes a comprehensive authentication system with file-based user data storage. Users can register, login, and manage their cryptocurrency portfolio securely.

## Features

### 🔐 Authentication
- **User Registration**: Create new accounts with username, email, and password
- **User Login**: Secure authentication with existing credentials
- **Session Management**: Automatic login persistence across browser sessions
- **Logout**: Secure logout with session cleanup

### 💾 Data Storage
- **Local Storage**: User data is stored securely in the browser's localStorage
- **File Export**: Export user data as JSON files for backup
- **File Import**: Import previously exported user data for restoration
- **Data Persistence**: User data persists across browser sessions

### 🛡️ Security Features
- **Protected Routes**: All main application routes require authentication
- **Session Validation**: Automatic authentication checks on app load
- **Secure Logout**: Complete session cleanup on logout

## File Structure

```
src/
├── contexts/
│   └── AuthContext.tsx          # Authentication context provider
├── components/
│   ├── ProtectedRoute.tsx       # Route protection component
│   └── UserDataManager.tsx      # Data export/import utility
├── lib/
│   └── userStorage.ts           # File-based storage management
├── pages/
│   └── Login.tsx                # Login/Registration page
└── types/
    └── user.ts                  # User data type definitions
```

## How It Works

### 1. User Registration
- Navigate to `/login` and switch to the "Register" tab
- Fill in username, email, and password
- Data is validated and stored locally
- User is automatically logged in after successful registration

### 2. User Login
- Navigate to `/login` and use the "Login" tab
- Enter username and password
- Authentication is verified against stored data
- Successful login redirects to the main dashboard

### 3. Data Management
- **Export**: Download user data as JSON file for backup
- **Import**: Restore user data from previously exported JSON files
- **Storage**: All data is stored in browser's localStorage

### 4. Route Protection
- All main routes (`/`, `/crypto/:id`, `/wallet`) are protected
- Unauthenticated users are redirected to `/login`
- Authenticated users can access all features

## Usage Examples

### Creating a New Account
1. Visit `/login`
2. Click "Register" tab
3. Fill in your details:
   - Username: `crypto_trader`
   - Email: `trader@example.com`
   - Password: `secure_password`
   - Confirm Password: `secure_password`
4. Click "Create Account"

### Logging In
1. Visit `/login`
2. Enter your credentials:
   - Username: `crypto_trader`
   - Password: `secure_password`
3. Click "Sign In"

### Managing Your Data
1. Navigate to `/wallet`
2. Scroll down to "User Data Management"
3. **Export**: Click "Export Data" to download backup
4. **Import**: Click "Import Data" and paste JSON data

## Technical Details

### Storage Implementation
- Uses browser's `localStorage` API for data persistence
- Data is stored as JSON strings with proper error handling
- Automatic data validation and sanitization

### Authentication Flow
1. App loads and checks for existing user session
2. If no session exists, redirects to login
3. After successful authentication, user data is stored in context
4. All protected routes check authentication status
5. Logout clears session and redirects to login

### Data Structure
```typescript
interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  createdAt: string;
  lastLogin: string;
}
```

## Security Considerations

⚠️ **Important Notes:**
- This is a client-side only implementation for demonstration purposes
- Passwords are stored in plain text (not recommended for production)
- Data is stored locally in the browser
- No server-side validation or encryption

### Production Recommendations
- Implement server-side authentication
- Hash passwords using bcrypt or similar
- Use JWT tokens for session management
- Implement proper HTTPS and security headers
- Add rate limiting and brute force protection

## Troubleshooting

### Common Issues

1. **Can't Login After Registration**
   - Check if username/email already exists
   - Verify password confirmation matches

2. **Data Not Persisting**
   - Ensure localStorage is enabled in your browser
   - Check browser console for errors

3. **Import Not Working**
   - Verify JSON format is correct
   - Check if data structure matches expected format

### Browser Compatibility
- Modern browsers with localStorage support
- Tested on Chrome, Firefox, Safari, Edge
- Requires JavaScript enabled

## Future Enhancements

- [ ] Password hashing and encryption
- [ ] Server-side authentication
- [ ] Two-factor authentication
- [ ] Password reset functionality
- [ ] Account deletion
- [ ] Data encryption at rest
- [ ] Multi-device sync
- [ ] Activity logging and audit trails

## Support

For issues or questions about the authentication system, check the browser console for error messages and ensure all dependencies are properly installed.
