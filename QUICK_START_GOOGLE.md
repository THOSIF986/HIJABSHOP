# 🚀 Quick Start: Enable Google Sign-In

## Current Status
❌ Google Sign-In is **NOT configured** yet
✅ All code is ready and working
✅ Just need to add your Google Client ID

## 3-Minute Setup

### Step 1: Create Google OAuth Credentials (2 minutes)

1. **Open Google Cloud Console**
   - Go to: https://console.cloud.google.com/apis/credentials
   - Sign in with your Google account

2. **Create Credentials**
   - Click **"Create Credentials"** → **"OAuth client ID"**
   - Application type: **"Web application"**
   - Name: "Hijab E-commerce" (or any name)

3. **Configure Origins**
   In **"Authorized JavaScript origins"**, add:
   ```
   http://localhost:3000
   http://localhost:3001
   ```

4. **Create & Copy**
   - Click **"Create"**
   - Copy the **Client ID** (looks like: `123456789-abc123.apps.googleusercontent.com`)

### Step 2: Add Client ID to Your Project (1 minute)

1. **Open `.env` file** in the project root
2. **Replace** this line:
   ```
   VITE_GOOGLE_CLIENT_ID=YOUR_GOOGLE_CLIENT_ID_HERE
   ```
   
   **With** your actual Client ID:
   ```
   VITE_GOOGLE_CLIENT_ID=123456789-abc123def456.apps.googleusercontent.com
   ```

3. **Save the file**

### Step 3: Restart Server

The server should auto-restart. If not:
- Stop the server (Ctrl+C)
- Run: `npm run dev`

### That's It! 🎉

Now when you go to the login page:
- You'll see the official "Sign in with Google" button
- Click it → Google popup appears
- Select account → Instant login!

---

## What Happens Now (Before Setup)

Since Google Client ID is not configured yet:
- ✅ Regular email/password login works
- ✅ Sign up works
- ℹ️ Google Sign-In shows a friendly message: "Not configured yet"
- ℹ️ No errors or broken functionality

## Need Help?

See detailed instructions in:
- `GOOGLE_SIGNIN_SETUP.md` - Complete guide
- `GOOGLE_SIGNIN_SUMMARY.md` - Implementation details

## Common Issues

**Q: Where do I find my Client ID?**
A: Google Cloud Console → APIs & Services → Credentials

**Q: Server still shows error?**
A: Make sure you:
   - Added localhost:3001 to Authorized origins
   - Saved the .env file
   - Restarted the dev server

**Q: Can I skip this?**
A: Yes! Google Sign-In is optional. Email/password login works perfectly.
