'use client';
import { useState } from 'react';
import Link from '@/components/ui/StaticLink';
import { useAuth } from '@/context/AuthContext';
import { useToast } from '@/context/ToastContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const { show } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (fd.get('password') !== fd.get('confirm')) { show('Passwords do not match.', 'error'); return; }
    setLoading(true);
    const res = await register({ name: fd.get('name'), email: fd.get('email'), password: fd.get('password') });
    if (res.success) { show('Account created! Welcome to VinylVault.', 'success'); setTimeout(() => window.location.href = '/account', 1000); }
    else show('Registration failed.', 'error');
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-[100px] pb-16 px-6 bg-deep-black relative overflow-hidden">
      <div className="bg-cream-white rounded-2xl p-12 max-w-[480px] w-full relative z-[2] shadow-lg">
        <h1 className="text-center text-2xl mb-2">Create Account</h1>
        <p className="text-center text-coffee text-sm mb-8">Join the VinylVault collector community</p>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div><label htmlFor="register-name" className="block text-xs font-semibold text-walnut mb-1.5">Full Name</label><input id="register-name" name="name" placeholder="John Collector" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div><label htmlFor="register-email" className="block text-xs font-semibold text-walnut mb-1.5">Email Address</label><input id="register-email" name="email" type="email" placeholder="your@email.com" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div><label htmlFor="register-password" className="block text-xs font-semibold text-walnut mb-1.5">Password</label><input id="register-password" name="password" type="password" placeholder="Create a password" required minLength="6" className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div><label htmlFor="register-confirm" className="block text-xs font-semibold text-walnut mb-1.5">Confirm Password</label><input id="register-confirm" name="confirm" type="password" placeholder="Re-enter password" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div className="flex items-start gap-2.5 text-xs text-coffee"><input type="checkbox" id="agree-reg" required className="mt-1 accent-gold" /><span>I agree to the <Link href="/policies/terms" className="text-gold underline">Terms of Service</Link> and <Link href="/policies/privacy" className="text-gold underline">Privacy Policy</Link></span></div>
          <button type="submit" disabled={loading} className="btn btn-primary btn-block btn-lg">{loading ? 'Creating...' : 'Create Account'}</button>
        </form>
        <div className="text-center mt-7 text-sm text-coffee">Already have an account? <Link href="/login" className="text-gold font-semibold">Sign in</Link></div>
      </div>
    </div>
  );
}
