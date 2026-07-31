import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'FAQ — VinylVault' };
export default function FaqPage() {
  return (
    <PolicyPage title="Frequently Asked Questions" updated="January 1, 2026">
      <h2>Orders</h2>
      <h3>How do I place an order?</h3>
      <p>Browse our shop, add items to your cart, and proceed to checkout.</p>
      <h3>Can I modify or cancel my order?</h3>
      <p>Orders can be cancelled within 12 hours. Email support@vinylvault.com.</p>
      <h3>How do I track my order?</h3>
      <p>You&apos;ll receive a tracking number email once your order ships.</p>
      <h2>Shipping</h2>
      <h3>How long does shipping take?</h3>
      <p>Standard shipping: 3-5 business days. Express: 2-3 business days.</p>
      <h3>Do you offer free shipping?</h3>
      <p>Free standard shipping on all U.S. orders over $50.</p>
      <h3>Do you ship internationally?</h3>
      <p>Currently, we only ship within the United States.</p>
      <h2>Returns</h2>
      <h3>What is your return policy?</h3>
      <p>We offer a 7-day return policy from the date of delivery.</p>
      <h3>How do I start a return?</h3>
      <p>Email support@vinylvault.com with your order number within 7 days of delivery.</p>
      <h3>When will I get my refund?</h3>
      <p>Refunds are processed within 5-7 business days after we receive the returned item.</p>
      <h2>Products</h2>
      <h3>Do you sell vinyl records?</h3>
      <p>No. We sell premium accessories for vinyl collectors — storage, cleaning, display, and turntable accessories.</p>
      <h2>Payment</h2>
      <h3>What payment methods do you accept?</h3>
      <p>Visa, Mastercard, American Express, Discover, PayPal, Apple Pay, and Google Pay.</p>
      <h3>Do you charge sales tax?</h3>
      <p>Colorado state sales tax (2.9%) is applied to orders shipped within Colorado.</p>
    </PolicyPage>
  );
}