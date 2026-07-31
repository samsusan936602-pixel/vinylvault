import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'DMCA Notice — VinylVault' };
export default function DmcaPage() {
  return (
    <PolicyPage title="DMCA Notice" updated="January 1, 2026">
      <p>VinylVault LLC respects intellectual property rights and complies with the Digital Millennium Copyright Act (DMCA).</p>
      <h2>1. Filing a DMCA Notice</h2>
      <p>If you believe content on our website infringes your copyright, send a written notice to our designated DMCA agent containing:</p>
      <ul><li>Physical or electronic signature of the copyright owner</li><li>Identification of the copyrighted work</li><li>Identification of the infringing material and its location</li><li>Your contact information</li><li>A good faith belief statement</li><li>A statement under penalty of perjury</li></ul>
      <h2>2. DMCA Agent</h2>
      <p>Email: dmca@vinylvault.com | Phone: +1 (303) 555-0199</p>
      <h2>3. Counter-Notice</h2>
      <p>If you believe your content was removed in error, you may file a counter-notice. We will restore content within 10-14 business days unless we receive notice of legal action.</p>
      <h2>4. Repeat Infringers</h2>
      <p>We will terminate accounts of users found to be repeat infringers.</p>
    </PolicyPage>
  );
}