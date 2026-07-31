import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'CCPA Notice — VinylVault' };
export default function CcpaPage() {
  return (
    <PolicyPage title="CCPA Notice at Collection" updated="January 1, 2026">
      <p>This Notice is provided pursuant to the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA).</p>
      <h2>Categories of Personal Information Collected</h2>
      <ul><li><strong>Identifiers:</strong> Name, email, phone, account credentials</li><li><strong>Commercial Information:</strong> Purchase history, order details</li><li><strong>Internet Activity:</strong> IP address, browser type, browsing history</li><li><strong>Geolocation Data:</strong> Approximate location based on IP</li></ul>
      <h2>Do Not Sell My Personal Information</h2>
      <p>VinylVault LLC <strong>does not sell</strong> personal information to third parties. We share certain information with service providers (payment processors, shipping carriers) which is not a &quot;sale&quot; under the CCPA.</p>
      <h2>Your CCPA Rights</h2>
      <ul><li>Right to Know</li><li>Right to Delete</li><li>Right to Correct</li><li>Right to Opt-Out</li><li>Right to Non-Discrimination</li></ul>
      <h2>How to Exercise Your Rights</h2>
      <p>Contact us at privacy@vinylvault.com or call +1 (303) 555-0199. We respond within 45 days.</p>
    </PolicyPage>
  );
}