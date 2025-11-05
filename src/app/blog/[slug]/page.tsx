import { collection, query, where, getDocs } from 'firebase/firestore';
import { getFirebaseAdmin } from '@/firebase/server-init';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import Image from 'next/image';
import Link from 'next/link';

type Props = {
  params: { slug: string };
};

// Function to fetch post data on the server
async function getPostData(slug: string) {
  const { firestore } = getFirebaseAdmin();
  let postData: any = null;

  try {
    const postsQuery = query(collection(firestore, 'blog'), where('slug', '==', slug), where('status', '==', 'published'));
    const querySnapshot = await getDocs(postsQuery);

    if (!querySnapshot.empty) {
      const postDoc = querySnapshot.docs[0];
      postData = { id: postDoc.id, ...postDoc.data() };
    }
  } catch (error) {
    console.error("Error fetching post data on server:", error);
  }

  if (!postData) {
    return null;
  }

  // Basic serialization: convert Timestamps to strings
  const serializableData = JSON.parse(JSON.stringify(postData, (key, value) => {
    if (value && typeof value === 'object' && value.seconds !== undefined) {
      return new Date(value.seconds * 1000).toISOString();
    }
    return value;
  }));

  return serializableData;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const postData = await getPostData(params.slug);

  if (!postData) {
    return {
      title: 'Postingan Tidak Ditemukan',
      description: 'Postingan blog yang Anda cari tidak dapat ditemukan.',
    };
  }

  return {
    title: `${postData.title} - FutureSkillsCamp Blog`,
    description: postData.excerpt,
    openGraph: {
        title: postData.title,
        description: postData.excerpt,
        images: [
            {
                url: postData.imageUrl,
                width: 1200,
                height: 630,
                alt: postData.title,
            },
        ],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPostData(params.slug);

  if (!post) {
    notFound();
  }
  
  const publishedDate = new Date(post.publishedAt).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
     <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 pt-20">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
            <header className="text-center mb-12">
                 <p className="font-body text-accent-1 font-bold">{post.tags?.join(', ')}</p>
                <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter mt-2">{post.title}</h1>
                 <div className="mt-6 flex items-center justify-center gap-4">
                    <Image
                        src={post.authorAvatar || 'https://i.pravatar.cc/150?u=' + post.authorId}
                        alt={post.authorName}
                        width={48}
                        height={48}
                        className="h-12 w-12 rounded-full object-cover"
                        data-ai-hint="author portrait"
                    />
                    <div>
                        <p className="font-bold text-neutral">{post.authorName}</p>
                        <p className="text-sm text-neutral-subtle">{publishedDate}</p>
                    </div>
                </div>
            </header>
            <figure className="mb-12">
                <Image
                    src={post.imageUrl}
                    alt={post.title}
                    width={1200}
                    height={675}
                    className="rounded-xl shadow-lg w-full h-auto"
                    priority
                    data-ai-hint="blog hero image"
                />
            </figure>
            <div 
                className="prose prose-lg dark:prose-invert max-w-none mx-auto"
                dangerouslySetInnerHTML={{ __html: post.content }}
            />

            <div className="mt-16 text-center">
                <Link href="/blog" className="text-accent-1 font-bold hover:underline">
                    &larr; Kembali ke semua postingan
                </Link>
            </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
