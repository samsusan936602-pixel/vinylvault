import NextLink from 'next/link';

/**
 * The static export is served from a conventional file server.  Disabling
 * App Router prefetching avoids RSC payload requests that require a rewrite
 * layer unavailable on hosts such as Python's static HTTP server.
 */
export default function StaticLink({ prefetch, ...props }) {
  return <NextLink {...props} prefetch={false} />;
}
