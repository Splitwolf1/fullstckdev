# Google OAuth Setup Guide

This guide explains how to set up Google Sign-In for the Farm-to-Table platform.

## What Was Implemented

✅ **Removed all mock data from dashboard pages:**
- Farmer inventory page - now uses real API for products
- Farmer orders page - now uses real API for orders
- Restaurant browse page - now uses real API for products and checkout
- Restaurant orders page - now uses real API for orders

✅ **Added Google Sign-In to authentication:**
- Login page - Users can sign in with Google
- Register page - Users can sign up with Google
- Integrated with backend API endpoints

## Google OAuth Configuration

### 1. Get Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API
4. Go to **Credentials** → **Create Credentials** → **OAuth 2.0 Client ID**
5. Configure OAuth consent screen:
   - User Type: External
   - App name: Farm-to-Table
   - User support email: Your email
   - Developer contact: Your email
6. Create OAuth 2.0 Client ID:
   - Application type: Web application
   - Name: Farm-to-Table Web Client
   - Authorized JavaScript origins:
     - `http://localhost:3000` (for development)
     - Your production URL (when deployed)
   - Authorized redirect URIs:
     - `http://localhost:3000` (for development)
     - Your production URL (when deployed)
7. Copy the **Client ID** (it will look like: `xxxxx.apps.googleusercontent.com`)

### 2. Update Environment Variables

In `frontend/.env.local`, replace the placeholder with your actual Google Client ID:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-actual-client-id-here.apps.googleusercontent.com
```

### 3. Backend Implementation Required

Your backend needs to implement two endpoints:

#### Login with Google: `POST /api/auth/google`
```json
Request:
{
  "token": "google-jwt-token",
  "role": "farmer" | "restaurant" | "distributor" | "inspector"
}

Response:
{
  "success": true,
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "role": "farmer",
    "profile": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "token": "jwt-auth-token"
}
```

#### Register with Google: `POST /api/auth/google-register`
```json
Request:
{
  "token": "google-jwt-token",
  "role": "farmer" | "restaurant" | "distributor" | "inspector",
  "businessName": "Optional business name",
  "location": "Optional location"
}

Response:
{
  "success": true,
  "user": {
    "id": "user-id",
    "email": "user@example.com",
    "role": "farmer",
    "profile": {
      "firstName": "John",
      "lastName": "Doe"
    }
  },
  "token": "jwt-auth-token"
}
```

### 4. Backend Token Verification

The backend should verify the Google token using Google's OAuth2 library:

**Node.js example:**
```javascript
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

async function verifyGoogleToken(token) {
  const ticket = await client.verifyIdToken({
    idToken: token,
    audience: process.env.GOOGLE_CLIENT_ID,
  });
  const payload = ticket.getPayload();
  return {
    email: payload.email,
    firstName: payload.given_name,
    lastName: payload.family_name,
    googleId: payload.sub,
  };
}
```

## How It Works

### Login Flow

1. User selects their role (farmer, restaurant, distributor, inspector)
2. User clicks "Continue with Google"
3. Google OAuth popup appears
4. User authenticates with Google
5. Frontend receives Google credential token
6. Frontend sends token + role to backend `/api/auth/google`
7. Backend verifies token with Google
8. Backend creates/finds user and returns JWT token
9. Frontend stores user data and redirects to dashboard

### Register Flow

1. User selects their role on step 1
2. User can either:
   - Click "Continue with Google" for quick signup
   - Continue with traditional form for detailed signup
3. If Google signup selected:
   - Frontend sends Google token + role + optional data to `/api/auth/google-register`
   - Backend creates new user account
   - User is automatically logged in

## Features

- **One-Tap Sign-In**: Google's One-Tap feature for faster login
- **Role Selection**: Users must select their role before signing in with Google
- **Fallback**: Traditional email/password authentication still available
- **Error Handling**: Clear error messages for failed authentication
- **Loading States**: Visual feedback during authentication

## Testing

1. Make sure your Google Client ID is configured in `.env.local`
2. Start the frontend: `npm run dev`
3. Navigate to `/login` or `/register`
4. Select a role
5. Click "Continue with Google"
6. Test the authentication flow

## Security Notes

⚠️ **Important Security Considerations:**

1. **Never commit** your Google Client ID to version control if it's a production credential
2. Backend must **always verify** the Google token - never trust the frontend
3. Use HTTPS in production
4. Keep your OAuth credentials secure
5. Regularly rotate credentials
6. Monitor OAuth usage in Google Cloud Console

## Troubleshooting

### "Google login failed" error
- Check that `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is set correctly
- Verify your domain is added to authorized JavaScript origins in Google Console
- Check browser console for detailed error messages

### Token verification fails on backend
- Ensure backend has the same Google Client ID
- Verify the token hasn't expired
- Check that the Google+ API is enabled

### "Invalid origin" error
- Add your localhost URL to authorized JavaScript origins
- Add your production URL when deploying
- Check for trailing slashes in URLs

## Next Steps

Once Google OAuth is working:
1. Add backend endpoints for `/api/auth/google` and `/api/auth/google-register`
2. Implement token verification on backend
3. Test the complete authentication flow
4. Add social profile picture support (optional)
5. Implement "Link Google Account" for existing users (optional)

## Resources

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [React OAuth Google Package](https://www.npmjs.com/package/@react-oauth/google)
- [Google Cloud Console](https://console.cloud.google.com/)
