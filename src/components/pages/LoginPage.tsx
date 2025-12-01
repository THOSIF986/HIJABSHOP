import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { toast } from 'sonner';
import type React from 'react';

interface LoginPageProps {
  onLoginSuccess: (user: { email: string; name: string; role: 'user' | 'admin' }) => void;
  onBack: () => void;
}

export default function LoginPage({ onLoginSuccess, onBack }: LoginPageProps) {
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPassword, setSignupPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!loginEmail || !loginPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsLoading(true);
    
    setTimeout(() => {
      // Check for admin credentials first
      const adminEmail = 'admin@bushrahijabs.com';
      const adminPassword = 'HijabAdmin@2025';
      
      if (loginEmail === adminEmail && loginPassword === adminPassword) {
        const adminUser = {
          email: adminEmail,
          name: 'Admin',
          role: 'admin' as const,
        };
        
        toast.success('Welcome Admin!');
        onLoginSuccess(adminUser);
        setLoginEmail('');
        setLoginPassword('');
        setIsLoading(false);
        return;
      }
      
      // Check registered users
      const storedUsers = localStorage.getItem('registered_users');
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      
      const foundUser = users.find(
        (u: any) => u.email === loginEmail && u.password === loginPassword
      );
      
      if (foundUser) {
        const user = {
          email: foundUser.email,
          name: foundUser.email.split('@')[0],
          role: 'user' as const,
        };
        
        toast.success(`Welcome back, ${user.name}!`);
        onLoginSuccess(user);
        setLoginEmail('');
        setLoginPassword('');
      } else {
        toast.error('Invalid email or password');
      }
      
      setIsLoading(false);
    }, 500);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!signupEmail || !signupPassword) {
      toast.error('Please fill in all fields');
      return;
    }

    if (signupPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setIsLoading(true);
    
    // Save user to localStorage
    setTimeout(() => {
      const storedUsers = localStorage.getItem('registered_users');
      const users = storedUsers ? JSON.parse(storedUsers) : [];
      
      // Check if email already exists
      const existingUser = users.find((u: any) => u.email === signupEmail);
      if (existingUser) {
        toast.error('Email already registered. Please login instead.');
        setIsLoading(false);
        return;
      }
      
      // Add new user
      const newUser = {
        email: signupEmail,
        password: signupPassword,
        createdAt: new Date().toISOString()
      };
      
      users.push(newUser);
      localStorage.setItem('registered_users', JSON.stringify(users));
      
      const user = {
        email: signupEmail,
        name: signupEmail.split('@')[0],
        role: 'user' as const,
      };
      
      toast.success('Account created successfully!');
      onLoginSuccess(user);
      setSignupEmail('');
      setSignupPassword('');
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <button
            onClick={onBack}
            className="text-sm text-gray-600 hover:text-gray-900 flex items-center gap-2 mb-6"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Store
          </button>
          <h2 className="text-center text-3xl font-bold text-gray-900">My Account</h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Sign in to your account or create a new one
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email" className="text-sm font-medium">
                    EMAIL ADDRESS <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder=""
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    disabled={isLoading}
                    className="h-11 bg-gray-100 border-gray-300"
                    autoComplete="username"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="login-password" className="text-sm font-medium">
                    PASSWORD <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder=""
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    disabled={isLoading}
                    className="h-11 bg-gray-100 border-gray-300"
                    autoComplete="current-password"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="remember"
                    className="w-4 h-4"
                  />
                  <Label htmlFor="remember" className="text-sm font-normal">
                    REMEMBER ME
                  </Label>
                </div>

                <Button type="submit" className="w-full h-11 bg-black hover:bg-gray-800 text-white font-medium" disabled={isLoading}>
                  {isLoading ? 'LOGGING IN...' : 'LOGIN'}
                </Button>

                <div className="text-center">
                  <a href="#" className="text-sm text-pink-500 hover:text-pink-600">
                    Lost your password?
                  </a>
                </div>
              </form>
            </TabsContent>
            
            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-email" className="text-sm font-medium">
                    EMAIL ADDRESS <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder=""
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    disabled={isLoading}
                    className="h-11 bg-gray-100 border-gray-300"
                    autoComplete="email"
                  />
                </div>
              
                <div className="space-y-2">
                  <Label htmlFor="signup-password" className="text-sm font-medium">
                    PASSWORD <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder=""
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    disabled={isLoading}
                    className="h-11 bg-gray-100 border-gray-300"
                    autoComplete="new-password"
                  />
                  <p className="text-xs text-gray-500">Minimum 6 characters required</p>
                </div>

                <Button type="submit" className="w-full h-11 bg-black hover:bg-gray-800 text-white font-medium" disabled={isLoading}>
                  {isLoading ? 'CREATING ACCOUNT...' : 'REGISTER'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}