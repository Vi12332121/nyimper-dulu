
import type { Metadata } from 'next';
import EventDetailClient from './event-detail-client';
import { notFound } from 'next/navigation';

type Props = {
  params: { id: string };
};

// Simplified metadata as data fetching is now on the client
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: `Detail Acara - FutureSkillsCamp`,
    description: `Lihat detail lengkap untuk acara di FutureSkillsCamp.`,
  };
}

// This Server Component now only extracts the ID and passes it to the Client Component.
// All data fetching logic is moved to the client to resolve the server-side rendering error.
export default async function CampDetailPage({ params }: Props) {
  const { id } = params;

  if (!id) {
    notFound();
  }

  return <EventDetailClient eventId={id} />;
}
