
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
// It also passes server-side environment variable status for debugging purposes.
export default async function CampDetailPage({ params }: Props) {
  const { id } = params;

  if (!id) {
    notFound();
  }

  // Safely read server environment variables to pass their status to the client.
  // We pass boolean flags for security, not the actual values.
  const serverConfigStatus = {
    projectId: !!process.env.FIREBASE_PROJECT_ID,
    clientEmail: !!process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: !!process.env.FIREBASE_PRIVATE_KEY,
  };

  return <EventDetailClient eventId={id} serverConfigStatus={serverConfigStatus} />;
}
