import PolicyPage from '@/components/policy/PolicyPage';
export const metadata = { title: 'Accessibility Statement — VinylVault' };
export default function AccessibilityPage() {
  return (
    <PolicyPage title="Accessibility Statement" updated="January 1, 2026">
      <p>VinylVault LLC is committed to ensuring digital accessibility for all users, including those with disabilities. We strive to comply with the ADA and WCAG 2.1 Level AA.</p>
      <h2>Our Commitment</h2>
      <ul><li>Regular accessibility audits</li><li>Keyboard navigation support</li><li>Screen reader compatibility with ARIA labels</li><li>Sufficient color contrast ratios (minimum 4.5:1)</li><li>Scalable text up to 200% zoom</li><li>Alternative text for all meaningful images</li></ul>
      <h2>Conformance Status</h2>
      <p>Our website aims to conform to WCAG 2.1 Level AA. We regularly test using WAVE, axe DevTools, and Lighthouse.</p>
      <h2>Keyboard Navigation</h2>
      <p>All interactive elements can be accessed using a keyboard. Use Tab to move forward, Shift+Tab backward, Enter to activate links.</p>
      <h2>Screen Reader Support</h2>
      <p>Our website works with JAWS, NVDA, and VoiceOver using semantic HTML5 and ARIA landmarks.</p>
      <h2>Color Contrast</h2>
      <p>We maintain a minimum contrast ratio of 4.5:1 for normal text and 3:1 for large text.</p>
      <h2>Accessibility Feedback</h2>
      <p>If you encounter accessibility barriers, please contact us at accessibility@vinylvault.com. We respond within 2 business days.</p>
    </PolicyPage>
  );
}