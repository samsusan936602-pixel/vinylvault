import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Cookie Policy — VinylVault' };
export default function CookiePolicyPage() {
  return (
    <PolicyPage title="Cookie Policy" updated="January 1, 2026">
      <p>This Cookie Policy explains how VinylVault LLC uses cookies and similar technologies on our website.</p>
      <h2>What Are Cookies?</h2>
      <p>Cookies are small text files placed on your device when you visit a website. They help remember your actions and preferences.</p>
      <h2>Types of Cookies We Use</h2>
      <h3>1. Essential Cookies (Strictly Necessary)</h3>
      <p>Required for website functionality (cart, checkout, authentication). You cannot opt out of these.</p>
      <h3>2. Preference Cookies</h3>
      <p>Remember your preferences, such as language and cookie consent choices.</p>
      <h3>3. Analytics Cookies</h3>
      <p>Help us understand how visitors use our website (Google Analytics, anonymized data).</p>
      <h3>4. Marketing Cookies</h3>
      <p>Used to display relevant advertisements. Only set with your explicit consent.</p>
      <h2>Cookie Duration</h2>
      <ul><li><strong>Session cookies:</strong> Deleted when you close your browser</li><li><strong>Persistent cookies:</strong> Remain for up to 2 years</li></ul>
      <h2>Managing Cookies</h2>
      <p>When you first visit, a cookie banner appears. You can Accept or Decline non-essential cookies. Change preferences anytime by clearing browser cookies.</p>
      <h2>Do Not Track Signals</h2>
      <p>If your browser sends a DNT signal, we will not use analytics or marketing cookies.</p>
      <h2>Third-Party Cookies</h2>
      <p>We use Google Analytics, Stripe, PayPal, and Google Fonts. These third parties have their own privacy policies.</p>
    </PolicyPage>
  );
}