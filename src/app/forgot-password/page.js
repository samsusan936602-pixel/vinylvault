'use client';

import { useState } from 'react';
import Link from '@/components/ui/StaticLink';
import { useToast } from '@/context/ToastContext';

export default function ForgotPasswordPage() {
  const { show } = useToast();
  const [submitted, setSubmitted] = useState(false);
  return <div className="min-h-screen flex items-center justify-center pt-[100px] pb-16 px-6 bg-deep-black"><div className="bg-cream-white rounded-2xl p-12 max-w-[480px] w-full shadow-lg"><h1 className="text-center text-2xl mb-2">Reset your password</h1><p className="text-center text-coffee text-sm mb-8">Enter the email associated with your account.</p>{submitted ? <p className="text-center text-coffee">If an account exists for that address, reset instructions have been requested. This demo does not send email.</p> : <form onSubmit={event => { event.preventDefault(); setSubmitted(true); show('Reset request recorded for this demo.', 'success'); }} className="space-y-5"><div><label htmlFor="reset-email" className="block text-xs font-semibold text-walnut mb-1.5">Email address</label><input id="reset-email" type="email" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div><button type="submit" className="btn btn-primary btn-block btn-lg">Request reset</button></form>}<p className="text-center mt-7 text-sm text-coffee"><Link href="/login" className="text-gold font-semibold">Return to sign in</Link></p></div></div>;
}
