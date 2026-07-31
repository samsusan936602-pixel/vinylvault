import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Shipping Policy — VinylVault' };
export default function ShippingPolicy() {
  return (
    <PolicyPage title="Shipping Policy" updated="January 1, 2026">
      <h2>Order Processing</h2>
      <p>Orders are processed within 1-2 business days after payment confirmation. You will receive a confirmation email with tracking information once your order ships.</p>
      <h2>Domestic Shipping (United States)</h2>
      <p>We ship to all 50 United States, including Alaska, Hawaii, and APO/FPO addresses.</p>
      <ul>
        <li><strong>Free Standard Shipping:</strong> Available on all orders over $50. Delivery in 3-5 business days via USPS or UPS.</li>
        <li><strong>Flat Rate Shipping:</strong> $7.99 for orders under $50. Delivery in 3-5 business days.</li>
        <li><strong>Express Shipping:</strong> $14.99. Delivery in 2-3 business days.</li>
        <li><strong>Overnight Shipping:</strong> $29.99. Delivery next business day if ordered before 12 PM MT.</li>
      </ul>
      <h2>Shipping Carriers</h2>
      <ul><li>USPS (United States Postal Service)</li><li>UPS (United Parcel Service)</li><li>FedEx (select orders)</li></ul>
      <h2>PO Box &amp; APO/FPO Addresses</h2>
      <p>We ship to PO Boxes via USPS only. APO/FPO addresses ship via USPS Priority Mail. Please allow additional delivery time for military addresses.</p>
      <h2>Order Tracking</h2>
      <p>Once your order ships, you will receive an email with a tracking number. Please allow up to 24 hours for tracking information to become active.</p>
      <h2>Lost or Damaged Packages</h2>
      <p>If your package is lost, stolen, or damaged in transit, contact us within 48 hours of the expected delivery date. We will file a claim with the carrier and resolve the issue.</p>
      <h2>International Shipping</h2>
      <p>At this time, VinylVault LLC only ships within the United States. We do not offer international shipping.</p>
      <h2>Order Cancellation</h2>
      <p>Orders can be cancelled within 12 hours of placement. Email support@vinylvault.com with your order number.</p>
    </PolicyPage>
  );
}