import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';

interface UserAuthenticationProps {
  onNext: () => void;
  onBack: () => void;
}

const UserAuthentication: React.FC<UserAuthenticationProps> = ({ onNext, onBack }) => {
  const [authMethod, setAuthMethod] = useState<'login' | 'guest'>('login');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would call an authentication API
    onNext();
  };

  const handleSendOtp = () => {
    // In a real app, this would send an OTP to the user's phone
    setShowOtp(true);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would verify the OTP
    onNext();
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Authentication</h2>
      
      {/* Changed from grid md:grid-cols-2 to grid-cols-1 to remove the second column */}
      <div className="grid md:grid-cols-1 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Existing Customer</CardTitle>
            <CardDescription>
              Sign in to your account for faster checkout
            </CardDescription>
          </CardHeader>
          <CardContent>
            {showOtp ? (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="otp">Enter OTP</Label>
                  <Input
                    id="otp"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter 6-digit OTP"
                    maxLength={6}
                  />
                </div>
                <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700">
                  Verify & Continue
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={() => setShowOtp(false)}
                >
                  Back to Login
                </Button>
              </form>
            ) : (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <Label>Login with</Label>
                  <div className="flex gap-2 mt-2">
                    <Button
                      type="button"
                      variant={authMethod === 'login' ? 'default' : 'outline'}
                      className={authMethod === 'login' ? 'bg-pink-600 hover:bg-pink-700' : ''}
                      onClick={() => setAuthMethod('login')}
                    >
                      Email/Password
                    </Button>
                    <Button
                      type="button"
                      variant={authMethod === 'guest' ? 'default' : 'outline'}
                      className={authMethod === 'guest' ? 'bg-pink-600 hover:bg-pink-700' : ''}
                      onClick={() => setAuthMethod('guest')}
                    >
                      Mobile OTP
                    </Button>
                  </div>
                </div>

                {authMethod === 'login' ? (
                  <>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email"
                      />
                    </div>
                    <div>
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                      />
                    </div>
                    <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700">
                      Login & Continue
                    </Button>
                  </>
                ) : (
                  <>
                    <div>
                      <Label htmlFor="phone">Mobile Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your mobile number"
                      />
                    </div>
                    <Button
                      type="button"
                      className="w-full bg-pink-600 hover:bg-pink-700"
                      onClick={handleSendOtp}
                    >
                      Send OTP
                    </Button>
                  </>
                )}
              </form>
            )}
          </CardContent>
        </Card>

        {/* Removed Guest Checkout Card completely */}
      </div>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onBack}>
          Previous Page
        </Button>
      </div>
    </div>
  );
};

export default UserAuthentication;