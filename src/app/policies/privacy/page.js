import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Privacy Policy — VinylVault' };
export default function PrivacyPolicy() {
  return (
    <PolicyPage title="Privacy Policy" updated="January 1, 2026">
      <p>VinylVault LLC is committed to protecting your privacy. This policy complies with the CCPA, CPA, COPPA, and CAN-SPAM Act.</p>
      <h2>1. Information We Collect</h2>
      <h3>1.1 Personal Information</h3>
      <ul><li>Create an account (name, email, password)</li><li>Place an order (shipping address, phone, payment info)</li><li>Subscribe to newsletter (email)</li><li>Contact support (name, email, message)</li></ul>
      <h3>1.2 Automatically Collected Information</h3>
      <ul><li>IP address and browser type</li><li>Device information</li><li>Pages visited and referring URLs</li><li>Cookies and similar technologies</li></ul>
      <h2>2. How We Use Your Information</h2>
      <ul><li>Processing and fulfilling orders</li><li>Providing customer support</li><li>Sending order confirmations and shipping updates</li><li>Marketing emails (only with opt-in consent)</li><li>Improving our website and services</li><li>Preventing fraud</li></ul>
      <h2>3. Information Sharing</h2>
      <p>We do not sell, rent, or trade your personal information. We may share with payment processors, shipping carriers, email providers, and analytics providers.</p>
      <h2>4. Cookie Policy</h2>
      <p>We use essential, analytics, marketing, and preference cookies. See our Cookie Policy for details.</p>
      <h2>5. Data Security</h2>
      <ul><li>SSL/TLS encryption</li><li>PCI DSS-compliant payment processing</li><li>Regular security audits</li></ul>
      <h2>6. Your Privacy Rights</h2>
      <h3>CCPA (California)</h3>
      <ul><li>Right to Know</li><li>Right to Delete</li><li>Right to Opt-Out (we do not sell data)</li><li>Right to Non-Discrimination</li></ul>
      <h3>CPA (Colorado)</h3>
      <ul><li>Right of Access</li><li>Right to Correction</li><li>Right to Deletion</li><li>Right to Data Portability</li></ul>
      <h2>7. Children&apos;s Privacy (COPPA)</h2>
      <p>Our website is not directed to children under 13. We do not knowingly collect personal information from children under 13.</p>
      <h2>8. Email Marketing (CAN-SPAM)</h2>
      <p>All marketing emails include sender identification, physical address, and unsubscribe link. Unsubscribe requests are processed within 10 business days.</p>
      <h2>9. Do Not Track Signals</h2>
      <p>We respond to DNT signals by not using analytics or marketing cookies for your session.</p>
    </PolicyPage>
  );
}