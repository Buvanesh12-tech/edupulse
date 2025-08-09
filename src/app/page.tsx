
"use client";

import dynamic from 'next/dynamic';

const AuroraHero = dynamic(() => import('@/components/aurora-hero').then(mod => mod.AuroraHero), {
  ssr: false,
  loading: () => <div className="relative grid min-h-screen place-content-center overflow-hidden bg-gray-950 px-4 py-24 text-gray-200" />
});

export default function Home() {
  return <AuroraHero />;
}
