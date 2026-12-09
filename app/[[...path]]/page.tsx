'use client';

import dynamic from 'next/dynamic';

const ExistingApp = dynamic(() => import('../experience-client'), { ssr: false, loading: () => <main aria-busy="true"/> });

export default function ExistingExperience() {
  return <ExistingApp />;
}
