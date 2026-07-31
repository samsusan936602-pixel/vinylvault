'use client';
import { useState } from 'react';
import Link from '@/components/ui/StaticLink';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function LoginPage() {
  const { login } = useAuth();
  const { show } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setLoading(true);
    const res = await login(fd.get('email'), fd.get('password'));
    if (res.success) { show('Welcome back!', 'success'); setTimeout(() => window.location.href = '/account', 1000); }
    else show('Login failed.', 'error');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-[100px] pb-16 px-6 bg-deep-black relative overflow-hidden">
      <div className="bg-cream-white rounded-2xl p-12 max-w-[480px] w-full relative z-[2] shadow-lg">
        <h1 className="text-center text-2xl mb-2">Welcome Back</h1>
        <p className="text-center text-coffee text-sm mb-8">Sign in to your VinylVault account</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div><label htmlFor="login-email" className="block text-xs font-semibold text-walnut mb-1.5">Email Address</label><input id="login-email" name="email" type="email" placeholder="your@email.com" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div><label htmlFor="login-password" className="block text-xs font-semibold text-walnut mb-1.5">Password</label><input id="login-password" name="password" type="password" placeholder="Enter your password" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div className="flex justify-between items-center text-xs text-coffee"><label className="flex items-center gap-1.5"><input id="login-remember" type="checkbox" name="remember" className="accent-gold" /> Remember me</label><Link href="/forgot-password" className="text-gold">Forgot password?</Link></div>
          <button type="submit" disabled={loading} className="btn btn-primary btn-block btn-lg">{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
        <div className="text-center text-xs text-coffee my-7 relative" role="separator" aria-hidden="true"><span className="bg-cream-white px-4 relative z-10">or continue with</span><div className="absolute top-1/2 left-0 right-0 h-px bg-walnut/15" /></div>
        <div className="flex gap-3">
          <button type="button" onClick={() => show('Google login coming soon', 'info')} className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-walnut/12 rounded text-xs font-semibold hover:border-gold transition-all">Google</button>
          <button type="button" onClick={() => show('Apple login coming soon', 'info')} className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-walnut/12 rounded text-xs font-semibold hover:border-gold transition-all">Apple</button>
        </div>
        <div className="text-center mt-7 text-sm text-coffee">New to VinylVault? <Link href="/register" className="text-gold font-semibold">Create an account</Link></div>
      </div>
    </div>
  );
}
