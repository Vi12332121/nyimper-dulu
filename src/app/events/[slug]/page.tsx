
import { collection, query, where, getDocs, getDoc, doc } from 'firebase/firestore';
import { getFirebaseAdmin } from '@/firebase/server-init';
import type { Metadata } from 'next';
import EventDetailClient from './event-detail-client';
import { notFound } from 'next/navigation';

type Props = {
  params: { slug: string };
};

// Function to fetch event data on the server
async function getEventData(slug: string) {
  const { firestore } = getFirebaseAdmin();
  let eventData: any = null;
  let eventId: string | null = null;

  try {
    const eventsQuery = query(collection(firestore, 'events'), where('slug', '==', slug));
    const querySnapshot = await getDocs(eventsQuery);

    if (!querySnapshot.empty) {
      const eventDoc = querySnapshot.docs[0];
      eventData = eventDoc.data();
      eventId = eventDoc.id;
    } else {
      // Fallback to check if the slug is actually an ID
      const docRef = doc(firestore, 'events', slug);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        eventData = docSnap.data();
        eventId = docSnap.id;
      }
    }
  } catch (error) {
    console.error("Error fetching event data on server:", error);
  }

  if (!eventData || !eventId) {
    return null;
  }

  // Basic serialization: convert Timestamps to strings if they exist
  const serializableData = JSON.parse(JSON.stringify(eventData, (key, value) => {
    // A more robust solution would handle Timestamps, but this is a quick fix
    if (value && typeof value === 'object' && value.seconds !== undefined) {
      return new Date(value.seconds * 1000).toISOString();
    }
    return value;
  }));


  return { ...serializableData, id: eventId };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const eventData = await getEventData(params.slug);

  if (!eventData) {
    return {
      title: 'Acara Tidak Ditemukan',
      description: 'Acara yang Anda cari tidak dapat ditemukan.',
    };
  }

  // Create a plain text description for metadata
  const plainDescription = (eventData.description || '')
    .replace(/<[^>]*>?/gm, '') // Remove HTML tags
    .replace(/\s+/g, ' ') // Condense whitespace
    .trim();

  return {
    title: `${eventData.name} - FutureSkillsCamp`,
    description: plainDescription.substring(0, 160), // Truncate for meta description
    openGraph: {
        title: `${eventData.name} - FutureSkillsCamp`,
        description: plainDescription.substring(0, 160),
        images: [
            {
                url: eventData.imageUrl,
                width: 1200,
                height: 630,
                alt: eventData.name,
            },
        ],
    },
  };
}

export default async function CampDetailPage({ params }: Props) {
  const initialEventData = await getEventData(params.slug);

  if (!initialEventData) {
    notFound();
  }

  return <EventDetailClient initialEvent={initialEventData} slug={params.slug} />;
}
