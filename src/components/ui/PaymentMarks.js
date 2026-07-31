import {
  siAmericanexpress,
  siApplepay,
  siDiscover,
  siGooglepay,
  siMastercard,
  siPaypal,
  siVisa,
} from 'simple-icons';

const PAYMENT_METHODS = [
  { name: 'Visa', icon: siVisa, width: 'w-10' },
  { name: 'Mastercard', icon: siMastercard, width: 'w-9' },
  { name: 'American Express', icon: siAmericanexpress, width: 'w-11' },
  { name: 'Discover', icon: siDiscover, width: 'w-11' },
  { name: 'PayPal', icon: siPaypal, width: 'w-10' },
  { name: 'Apple Pay', icon: siApplepay, width: 'w-11' },
  { name: 'Google Pay', icon: siGooglepay, width: 'w-11' },
];

export default function PaymentMarks({ className = '', iconClassName = '' }) {
  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Payment methods">
      {PAYMENT_METHODS.map(({ name, icon, width }) => (
        <li key={name} className={`flex h-9 min-w-[3.5rem] items-center justify-center rounded-md border border-cream-white/25 bg-cream-white px-2 shadow-[0_1px_0_rgba(255,255,255,0.1)] ${iconClassName}`}>
          <svg viewBox="0 0 24 24" role="img" aria-label={name} className={`h-4 ${width}`}>
            <path d={icon.path} fill={`#${icon.hex}`} />
          </svg>
        </li>
      ))}
    </ul>
  );
}
