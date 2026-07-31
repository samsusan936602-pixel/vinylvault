import Link from '@/components/ui/StaticLink';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-deep-black flex items-center justify-center text-center px-6">
      <div className="relative z-[2] max-w-[500px]">
        <div className="font-bebas text-8xl text-gold leading-none mb-4">404</div>
        <h1 className="text-cream-white text-xl italic mb-3">This Record Skipped a Groove</h1>
        <p className="text-cream/60 mb-8">The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back to the music.</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <Link href="/" className="btn btn-primary btn-lg">Back Home</Link>
          <Link href="/shop" className="btn btn-outline btn-lg">Browse Shop</Link>
        </div>
      </div>
    </div>
  );
}
