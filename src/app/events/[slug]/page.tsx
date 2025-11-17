
import type { Metadata } from 'next';
import EventDetailClient from './event-detail-client';
import { notFound } from 'next/navigation';

type Props = {
  params: { slug: string };
};

// Simplified metadata as we are moving data fetching to the client
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  // Metadata will be dynamically set in the client component via useEffect
  return {
    title: `Detail Acara - FutureSkillsCamp`,
    description: `Lihat detail lengkap untuk acara di FutureSkillsCamp.`,
  };
}

// This Server Component now only extracts the slug and passes it to the Client Component.
// All data fetching logic is moved to the client to resolve the server-side rendering error.
export default async function CampDetailPage({ params }: Props) {
  const { slug } = params;

  if (!slug) {
    notFound();
  }

  return <EventDetailClient slug={slug} />;
}
