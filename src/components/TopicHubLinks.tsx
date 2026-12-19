'use client';

import Link from 'next/link';
import { topicHubs } from '@/data/topics';

export default function TopicHubLinks({ href }: { href: string }) {
  const relatedHubs = topicHubs.filter(
    (hub) =>
      hub.corePage.href === href ||
      hub.supportingAssets.some((asset) => asset.href === href)
  );

  if (relatedHubs.length === 0) return null;

  return (
    <section className="border-t border-cyan-100 bg-[#F8FEFF] px-6 py-14">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-xl font-semibold text-[#0F172A]">
          Explore Related Topics
        </h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2">
          {relatedHubs.map((hub) => (
            <li key={hub.slug}>
              <Link
                href={`/topics/${hub.slug}`}
                className="group block h-full rounded-xl border border-cyan-100 bg-white p-5 transition hover:border-cyan-300 hover:shadow-sm"
              >
                <span className="font-semibold text-cyan-800 group-hover:text-cyan-900">
                  {hub.title}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-slate-600">
                  {hub.excerpt}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
