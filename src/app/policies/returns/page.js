import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Return Policy — VinylVault' };
export default function ReturnsPolicy() {
  return (
    <PolicyPage title="Return & Refund Policy" updated="January 1, 2026">
      <h2>7-Day Return Policy</h2>
      <p>VinylVault LLC offers a <strong>7-day return policy</strong> from the date of delivery. If you are not completely satisfied, you may return eligible items within 7 days for a full refund or exchange.</p>
      <h2>Return Eligibility</h2>
      <ul>
        <li>Item is unused, unworn, and in the same condition as received</li>
        <li>Item is in its original packaging with all tags, accessories, and documentation</li>
        <li>Item is not on the non-returnable list (see below)</li>
        <li>Return request is submitted within 7 days of delivery date</li>
        <li>Proof of purchase (order number or receipt) is provided</li>
      </ul>
      <h2>Non-Returnable Items</h2>
      <ul>
        <li>Opened or used cleaning solutions and fluids</li>
        <li>Custom or personalized products</li>
        <li>Gift cards</li>
        <li>Items marked as &quot;Final Sale&quot; or &quot;Clearance&quot;</li>
        <li>Products damaged by misuse, improper care, or normal wear and tear</li>
      </ul>
      <h2>Return Process</h2>
      <ul>
        <li><strong>Step 1:</strong> Email support@vinylvault.com with your order number and reason for return within 7 days of delivery.</li>
        <li><strong>Step 2:</strong> Receive a Return Authorization (RA) number and return shipping address within 1-2 business days.</li>
        <li><strong>Step 3:</strong> Pack the item securely in its original packaging. Include the RA number and receipt.</li>
        <li><strong>Step 4:</strong> Ship the item to the address provided. We recommend using a trackable shipping method.</li>
        <li><strong>Step 5:</strong> Once we receive and inspect the returned item, a refund will be processed within 5-7 business days.</li>
      </ul>
      <h2>Return Shipping Costs</h2>
      <ul>
        <li><strong>Defective or incorrect items:</strong> VinylVault LLC covers return shipping costs.</li>
        <li><strong>Buyer&apos;s remorse:</strong> Customer is responsible for return shipping costs.</li>
        <li><strong>Original shipping charges:</strong> Non-refundable except in cases of defective or incorrect items.</li>
      </ul>
      <h2>Damaged or Defective Items</h2>
      <p>If you receive a damaged or defective item, contact us within 48 hours of delivery with photos. We will arrange a replacement or full refund at no additional cost.</p>
      <h2>Restocking Fee</h2>
      <p>A 10% restocking fee may apply to returns of large furniture or shelving items. This fee is waived for defective or incorrect items.</p>
    </PolicyPage>
  );
}