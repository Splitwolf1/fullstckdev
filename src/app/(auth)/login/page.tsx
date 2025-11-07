'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { auth, type UserRole } from '@/lib/auth';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('farmer');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Use auth utility to login
      await auth.login(email, password, role);

      // Redirect based on role
      router.push(`/${role}`);
    } catch (err) {
      setError('Login failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setIsLoading(true);
    setError('');

    try {
      // Send Google token to backend
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          token: credentialResponse.credential,
          role,
        }),
      });

      const data = await response.json();

      if (data.success && data.user) {
        // Store user data locally
        const user = {
          id: data.user.id,
          email: data.user.email,
          name: data.user.profile
            ? `${data.user.profile.firstName} ${data.user.profile.lastName}`
            : data.user.email,
          role: data.user.role,
          profile: data.user.profile,
        };

        if (typeof window !== 'undefined') {
          localStorage.setItem('user-role', user.role);
          localStorage.setItem('user-data', JSON.stringify(user));
          localStorage.setItem('user', JSON.stringify(data.user));
          localStorage.setItem('auth-token', data.token);
          document.cookie = `user-role=${user.role}; path=/; max-age=604800`;
        }

        router.push(`/${user.role}`);
      } else {
        throw new Error(data.message || 'Google login failed');
      }
    } catch (err: any) {
      console.error('Google login error:', err);
      setError(err.message || 'Google login failed. Please try again.');
      setIsLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError('Google login failed. Please try again.');
  };

  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  return (
    <GoogleOAuthProvider clientId={googleClientId || ''}>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 flex items-center justify-center p-4">
        <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
          {/* Left side - Branding */}
          <div className="hidden md:block space-y-6">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-green-800">
                🌾 Farm-to-Table
              </h1>
              <p className="text-xl text-gray-600">
                Smart Supply Chain Platform
              </p>
              <p className="text-gray-500">
                Connecting farmers, distributors, restaurants, and health inspectors
                for a more sustainable and transparent food supply chain.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl mb-2">🌾</div>
                <div className="font-semibold text-gray-800">Farmers</div>
                <div className="text-sm text-gray-500">Manage inventory</div>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl mb-2">🍽️</div>
                <div className="font-semibold text-gray-800">Restaurants</div>
                <div className="text-sm text-gray-500">Order fresh produce</div>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl mb-2">🚚</div>
                <div className="font-semibold text-gray-800">Distributors</div>
                <div className="text-sm text-gray-500">Manage deliveries</div>
              </div>
              <div className="p-4 bg-white rounded-lg shadow-sm">
                <div className="text-3xl mb-2">🔍</div>
                <div className="font-semibold text-gray-800">Inspectors</div>
                <div className="text-sm text-gray-500">Ensure compliance</div>
              </div>
            </div>
          </div>

          {/* Right side - Login form */}
          <Card className="w-full shadow-xl">
            <CardHeader className="text-center space-y-2">
              <div className="md:hidden text-4xl mb-2">🌾</div>
              <CardTitle className="text-3xl font-bold">
                Welcome Back
              </CardTitle>
              <CardDescription>
                Sign in to your account to continue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="role">I am a...</Label>
                  <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="farmer">🌾 Farmer</SelectItem>
                      <SelectItem value="restaurant">🍽️ Restaurant</SelectItem>
                      <SelectItem value="distributor">🚚 Distributor</SelectItem>
                      <SelectItem value="inspector">🔍 Health Inspector</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor="password">Password</Label>
                    <a href="#" className="text-sm text-primary hover:underline">
                      Forgot password?
                    </a>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                    <p className="text-sm text-red-600">{error}</p>
                  </div>
                )}

                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-white px-2 text-gray-500">Or continue with</span>
                  </div>
                </div>

                <div className="flex justify-center">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    useOneTap
                    text="signin_with"
                    shape="rectangular"
                    size="large"
                    width="100%"
                  />
                </div>

                <p className="text-center text-sm text-gray-600">
                  Don't have an account?{' '}
                  <a href="/register" className="text-primary font-semibold hover:underline">
                    Sign up
                  </a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}
