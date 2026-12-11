import type { ReactNode } from 'react';
import Link from 'next/link';
import { themePath } from '@/content/themed-playgrounds';

export default function RopeBridgeGuideLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <section aria-label="Related playground planning" className="bg-sand py-10">
        <div className="shell">
          <h2 className="font-display text-2xl text-ink">Planning the whole play area?</h2>
          <p className="mt-3 max-w-prose text-body">
            See how crossings, towers and slides can fit into a wider play route.{' '}
            <Link href={themePath} className="font-medium text-accent underline underline-offset-4">
              Explore outdoor themed playground concepts
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
