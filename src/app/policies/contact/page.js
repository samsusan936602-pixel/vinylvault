'use client';
import { useState } from 'react';
import PolicyPage from '@/components/policy/PolicyPage';
import { useToast } from '@/context/ToastContext';
import API from '@/lib/api';

export default function ContactPage() {
  const { show } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    setLoading(true);
    await API.sendContact({ name: fd.get('name'), email: fd.get('email'), subject: fd.get('subject'), message: fd.get('message') });
    show('Message sent! We will respond within 24 hours.', 'success');
    e.target.reset();
    setLoading(false);
  };

  return (
    <PolicyPage title="Contact Us" updated="January 1, 2026">
      <p>We&apos;re here to help. Reach out with any questions about products, orders, or your vinyl collection setup.</p>
      <h2>Send Us a Message</h2>
      <form onSubmit={handleSubmit} className="space-y-4 mt-6">
        <div className="grid grid-cols-2 gap-4">
          <div><label htmlFor="contact-name" className="sr-only">Your name</label><input id="contact-name" name="name" placeholder="Your Name *" required className="px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
          <div><label htmlFor="contact-email" className="sr-only">Email address</label><input id="contact-email" name="email" type="email" placeholder="Email *" required className="px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" /></div>
        </div>
        <label htmlFor="contact-subject" className="sr-only">Subject</label>
        <select id="contact-subject" name="subject" required className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none">
          <option value="">Select a topic</option>
          <option value="order">Order Inquiry</option>
          <option value="product">Product Question</option>
          <option value="returns">Returns &amp; Refunds</option>
          <option value="shipping">Shipping</option>
          <option value="other">Other</option>
        </select>
        <label htmlFor="contact-message" className="sr-only">Message</label>
        <textarea id="contact-message" name="message" rows="6" required placeholder="How can we help you?" className="w-full px-4 py-3 border border-walnut/15 rounded text-sm focus:border-gold focus:outline-none" />
        <button type="submit" disabled={loading} className="btn btn-primary btn-lg">{loading ? 'Sending...' : 'Send Message'}</button>
      </form>
      <h2>Other Ways to Reach Us</h2>
      <ul>
        <li><strong>Order Support:</strong> orders@vinylvault.com</li>
        <li><strong>Privacy Inquiries:</strong> privacy@vinylvault.com</li>
        <li><strong>Wholesale:</strong> wholesale@vinylvault.com</li>
      </ul>
    </PolicyPage>
  );
}