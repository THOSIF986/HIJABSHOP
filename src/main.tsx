
  import { createRoot } from "react-dom/client";
  import App from "./App.tsx";
  import "./index.css";
  import { GoogleOAuthProvider } from '@react-oauth/google';

  // Get Google Client ID from environment variable
  // Set this in your .env file: VITE_GOOGLE_CLIENT_ID=your_client_id
  const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";

  // Only render GoogleOAuthProvider if we have a valid Client ID
  const AppWithAuth = GOOGLE_CLIENT_ID ? (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  ) : (
    <App />
  );

  createRoot(document.getElementById("root")!).render(AppWithAuth);
  