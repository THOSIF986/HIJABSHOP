# Google Sign-In Setup Instructions

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the Google+ API for your project

## Step 2: Create OAuth 2.0 Credentials

1. Go to **APIs & Services** > **Credentials**
2. Click **Create Credentials** > **OAuth client ID**
3. Select **Web application** as the application type
4. Add the following to **Authorized JavaScript origins**:
   - `http://localhost:3000`
   - `http://localhost:3001`
   - Your production URL (when deployed)
5. Add the following to **Authorized redirect URIs** (if needed):
   - `http://localhost:3000`
   - `http://localhost:3001`
6. Click **Create**
7. Copy your **Client ID**

## Step 3: Configure Your Application

1. Open the `.env` file in the root directory
2. Replace `YOUR_GOOGLE_CLIENT_ID_HERE` with your actual Client ID:
   ```
   VITE_GOOGLE_CLIENT_ID=123456789-abcdefghijklmnop.apps.googleusercontent.com
   ```

## Step 4: Restart the Development Server

After updating the `.env` file, restart your development server:

```bash
npm run dev
```

## How It Works

- Users can now click "Sign in with Google" on the login page
- They'll see a Google sign-in popup
- After authentication, their Google profile info (name, email) will be used
- They'll be automatically logged into your application

## Security Notes

- Never commit your `.env` file to version control
- The `.env` file is already in `.gitignore`
- Keep your Google Client ID secure
- For production, use environment variables on your hosting platform

## Troubleshooting

**Issue**: "Popup closed by user"
- User closed the Google sign-in popup before completing authentication

**Issue**: "Invalid client ID"
- Check that your Client ID in `.env` is correct
- Make sure there are no extra spaces or quotes
- Restart the dev server after changing `.env`

**Issue**: "Unauthorized origin"
- Add your localhost URL to Authorized JavaScript origins in Google Cloud Console
- Make sure the port number matches (3000 or 3001)
