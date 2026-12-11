import type { NextConfig } from 'next';
import { PHASE_PRODUCTION_BUILD } from 'next/constants';
import { execFileSync } from 'node:child_process';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    // The runtime optimiser was measured in production and found to be a
    // pass-through: every file came back byte for byte identical to the
    // source, at every requested width. So it cost a Worker invocation per
    // image and delivered nothing - and the `srcset` it advertised was a
    // fiction, because a browser asking for a 640px candidate was handed
    // the full-size file. The images in `public/images` are already WebP at
    // the size they are meant to be served, so they go out as they are -
    // the same bytes, served straight from the edge instead of the Worker.
    unoptimized: true,
  },
  experimental: {
    // The root layout lives inside the [locale] segment, which is the
    // documented way to build an internationalised App Router — but it means
    // there is no single top-level layout to hang a global 404 on. This flag
    // provides one (src/app/global-not-found.tsx).
    globalNotFound: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default function config(phase: string): NextConfig {
  // OpenNext's direct build path also loads this config; it cannot skip the gate.
  if (phase === PHASE_PRODUCTION_BUILD) {
    execFileSync(process.execPath, ['scripts/seo/sync-guide-v2.mjs', '--check'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/sync-guide-images.mjs', '--check'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/sync-cost-guide.mjs', '--check'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/sync-cost-guide-images.mjs', '--check'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/sync-splash-guide.mjs', '--check'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/sync-shade-guide.mjs', '--check'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-climbing-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-stainless-slide-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-playground-shade-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-home-water-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-home-water-v51-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-seo-build-approval.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-hotel-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-school-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-campground-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-arch-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-commercial-pool-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-tipping-bucket-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-tube-slide-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/seo/check-rope-bridge-guide-release.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/catalog-source-coverage.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
    execFileSync(process.execPath, ['scripts/product-catalog-check.mjs'], { cwd: process.cwd(), stdio: 'inherit' });
  }
  return nextConfig;
}
