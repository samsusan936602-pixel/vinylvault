import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Terms of Service — VinylVault' };
export default function TermsPolicy() {
  return (
    <PolicyPage title="Terms of Service" updated="January 1, 2026">
      <p>By accessing or using vinylvault.com, you agree to be bound by these Terms of Service.</p>
      <h2>1. Acceptance of Terms</h2>
      <p>These Terms constitute a legally binding agreement between you and VinylVault LLC.</p>
      <h2>2. Eligibility</h2>
      <p>You must be at least 18 years of age to use this Service.</p>
      <h2>3. Company Information</h2>
      <p>VinylVault LLC is a limited liability company registered in the State of Colorado, United States.</p>
      <h2>4. Products &amp; Services</h2>
      <p>We sell vinyl record storage, cleaning, display, and turntable accessories. We do <strong>not</strong> sell vinyl records, music, or audio content.</p>
      <h2>5. Pricing &amp; Payment</h2>
      <ul><li>All prices in USD</li><li>Colorado state sales tax (2.9%) applied to CO orders</li><li>We accept Visa, Mastercard, Amex, Discover, PayPal, Apple Pay, Google Pay</li></ul>
      <h2>6. Order Acceptance</h2>
      <p>We reserve the right to refuse or cancel any order at our discretion.</p>
      <h2>7. Returns</h2>
      <p>Returns are governed by our 7-Day Return Policy.</p>
      <h2>8. Intellectual Property</h2>
      <p>All content is the property of VinylVault LLC and protected by U.S. and international copyright laws.</p>
      <h2>9. Disclaimer of Warranties</h2>
      <p>The Service and products are provided &quot;as is&quot; without warranties of any kind.</p>
      <h2>10. Limitation of Liability</h2>
      <p>VinylVault LLC shall not be liable for indirect, incidental, special, or consequential damages.</p>
      <h2>11. Dispute Resolution</h2>
      <ul><li>Binding arbitration in Denver, Colorado</li><li>Class action waiver</li><li>Governed by Colorado law</li></ul>
    </PolicyPage>
  );
}