import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { signInWithEmail, signUpWithEmail, signInWithGoogle } from '../lib/supabase';
import { AlertCircle } from 'lucide-react';

export const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      if (isLogin) {
        const { error } = await signInWithEmail(email, password);
        if (error) {
          setErrorMsg(error.message);
        } else {
          navigate('/dashboard');
        }
      } else {
        const { error } = await signUpWithEmail(email, password, username);
        if (error) {
          setErrorMsg(error.message);
        } else {
          setErrorMsg('Verification email sent! Please check your inbox.');
        }
      }
    } catch (e: unknown) {
      setErrorMsg(e instanceof Error ? e.message : 'An error occurred during authentication.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setErrorMsg('');
    try {
      const { error } = await signInWithGoogle();
      if (error) {
        setErrorMsg(error.message);
      }
    } catch (e: unknown) {
      setErrorMsg(e instanceof Error ? e.message : 'Failed to start Google OAuth.');
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-4">
      <Card glow className="w-full max-w-md">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-display font-bold text-white mb-2">
            {isLogin ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="text-slate-400">
            {isLogin ? 'Log in to continue your journey.' : 'Start tracking your carbon twin today.'}
          </p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl flex gap-3 text-sm text-red-400 items-start">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <p>{errorMsg}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <Input label="Username" placeholder="EcoWarrior99" required value={username} onChange={e => setUsername(e.target.value)} disabled={isLoading} />
          )}
          <Input label="Email address" type="email" placeholder="you@example.com" required value={email} onChange={e => setEmail(e.target.value)} disabled={isLoading} />
          <Input label="Password" type="password" placeholder="••••••••" required value={password} onChange={e => setPassword(e.target.value)} disabled={isLoading} />

          <Button type="submit" className="w-full mt-6" size="lg" disabled={isLoading}>
            {isLoading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
          </Button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-surface-border"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-[#0b0f19] px-2 text-slate-500">Or continue with</span>
          </div>
        </div>

        <Button 
          variant="outline" 
          onClick={handleGoogleLogin} 
          className="w-full flex items-center justify-center gap-2 border-surface-border text-white hover:bg-surface-elevated"
          disabled={isLoading}
        >
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l3.227-3.107C18.222 1.938 15.42 1 12.24 1 6.012 1 1 6.012 1 12.24s5.012 11.24 11.24 11.24c6.502 0 10.82-4.57 10.82-11.02 0-.74-.08-1.3-.18-1.86l-9.64-.315z"/>
          </svg>
          Continue with Google
        </Button>

        <div className="mt-6 text-center text-sm text-slate-400">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-eco-400 hover:text-eco-300 font-medium"
            type="button"
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </div>
      </Card>
    </div>
  );
};
