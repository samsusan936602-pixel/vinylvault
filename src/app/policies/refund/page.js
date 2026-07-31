import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Refund Policy — VinylVault' };
export default function RefundPolicy() {
  return (
    <PolicyPage title="Refund Policy" updated="January 1, 2026">
      <p>This Refund Policy is part of our Return &amp; Refund Policy and provides detailed information about how refunds are processed.</p>
      <h2>Refund Eligibility</h2>
      <ul>
        <li>Item returned within 7 days of delivery</li>
        <li>Item is unused and in original packaging</li>
        <li>Return Authorization (RA) number obtained</li>
        <li>Proof of purchase provided</li>
      </ul>
      <h2>Refund Processing Time</h2>
      <ul>
        <li><strong>Credit/Debit Card:</strong> 5-7 business days</li>
        <li><strong>PayPal:</strong> 3-5 business days</li>
        <li><strong>Apple Pay / Google Pay:</strong> 5-7 business days</li>
      </ul>
      <h2>Refund Amount</h2>
      <p>The refund includes the full product price and original shipping charges (only for defective/incorrect items). Return shipping costs and a possible 10% restocking fee for large items are not included.</p>
      <h2>Partial Refunds</h2>
      <p>Partial refunds may be issued for items returned with missing parts, signs of use, or returned outside the 7-day window.</p>
      <h2>Refund for Damaged/Defective Items</h2>
      <p>Full refund or replacement with all shipping costs covered. Report damage within 48 hours with photos.</p>
      <h2>Order Cancellation Refunds</h2>
      <p>If you cancel within 12 hours, a full refund is issued within 3-5 business days.</p>
      <h2>Refund Method</h2>
      <p>All refunds are issued to the original payment method. We cannot refund to a different account.</p>
    </PolicyPage>
  );
}