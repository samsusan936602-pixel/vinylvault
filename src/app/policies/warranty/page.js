import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Warranty Policy — VinylVault' };
export default function WarrantyPage() {
  return (
    <PolicyPage title="Warranty Policy" updated="January 1, 2026">
      <p>VinylVault LLC stands behind the quality of our products. This Warranty Policy outlines coverage for defective products.</p>
      <h2>1. Warranty Coverage</h2>
      <p>All VinylVault products come with a <strong>1-year limited warranty</strong> from the date of purchase against defects in materials and workmanship under normal use.</p>
      <h2>2. What Is Covered</h2>
      <ul><li>Manufacturing defects (cracks, splits, warping)</li><li>Defective hardware (hinges, latches, handles)</li><li>Finish defects (peeling, chipping not caused by misuse)</li><li>Structural failure under normal load</li><li>Electronic component failure (LED strips, clocks)</li></ul>
      <h2>3. What Is Not Covered</h2>
      <ul><li>Damage from misuse or improper care</li><li>Normal wear and tear</li><li>Improper assembly or installation</li><li>Shipping damage (file claim with carrier)</li><li>Modifications by unauthorized parties</li></ul>
      <h2>4. Warranty Claim Process</h2>
      <ul><li>Email warranty@vinylvault.com with order number and defect description</li><li>Include clear photos of the defect</li><li>We review within 3-5 business days</li><li>If approved, replacement or refund issued</li></ul>
      <h2>5. Remedies</h2>
      <p>At our discretion: replace the defective product, issue full refund, or provide store credit.</p>
    </PolicyPage>
  );
}