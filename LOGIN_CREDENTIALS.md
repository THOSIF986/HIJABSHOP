# Login Credentials

## Unified Login System

This application uses a **single login page** for both admin and regular users. The system automatically detects the user role based on credentials and routes them to the appropriate dashboard.

---

## Admin Access

**Email:** `admin@bushrahijabs.com`  
**Password:** `HijabAdmin@2025`  
**Role:** Admin  
**Redirects to:** Admin Dashboard

---

## User Access

### For New Users:
1. Click on "LOGIN / SIGN IN" in the header
2. Go to the "Register" tab
3. Enter your email and create a password (minimum 6 characters)
4. Click "REGISTER"
5. You'll be automatically logged in and redirected to your User Account Dashboard

### For Existing Users:
1. Click on "LOGIN / SIGN IN" in the header
2. Stay on the "Login" tab
3. Enter your registered email and password
4. Click "LOGIN"
5. You'll be redirected to your User Account Dashboard

---

## How It Works

1. **Single Login Form**: Both admins and users use the same login page
2. **Role Detection**: The system checks credentials:
   - If email is `admin@bushrahijabs.com` → Admin role
   - Otherwise → User role
3. **Automatic Routing**:
   - Admin users → `/admin-dashboard` (Admin Panel)
   - Regular users → `/my-account` (User Account Page)
4. **Access Control**:
   - Non-admin users cannot access the admin dashboard
   - Attempting to access admin features shows "Access Denied"
5. **Persistent Session**:
   - Login state is saved in browser localStorage
   - Users stay logged in across page refreshes
   - Session persists until explicit logout

---

## Security Notes

- User passwords are stored in browser localStorage for demo purposes
- Admin credentials are hardcoded for simplicity
- In production, implement proper backend authentication with encrypted passwords

---

## Testing the System

### Test Admin Login:
1. Go to LOGIN / SIGN IN
2. Enter: `admin@bushrahijabs.com` / `HijabAdmin@2025`
3. Click LOGIN
4. Verify you're redirected to the Admin Dashboard

### Test User Registration & Login:
1. Go to LOGIN / SIGN IN
2. Click "Register" tab
3. Enter: `test@example.com` / `password123`
4. Click REGISTER
5. Verify you're redirected to User Account Dashboard
6. Logout and login again with same credentials
7. Verify you can access your account

### Test Access Control:
1. Login as a regular user
2. Try to access `#admin` in URL
3. Verify you get redirected with "Access Denied" message
