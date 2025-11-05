
'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import Link from 'next/link';
import Image from 'next/image';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';

const BlogCard = ({ post }: { post: any }) => (
    <article className="group flex flex-col gap-4 rounded-xl border border-gray-200 bg-white dark:border-primary/20 dark:bg-primary/5 p-4 transition-all hover:shadow-lg">
        <Link href={`/blog/${post.slug}`} className="block overflow-hidden rounded-lg">
            <Image
                src={post.imageUrl}
                alt={post.title}
                width={400}
                height={225}
                className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint="blog post image"
            />
        </Link>
        <div className="flex flex-grow flex-col">
            <div className="flex-grow">
                <p className="mb-2 text-sm font-semibold text-accent-1">
                    {post.tags?.join(', ')} • {new Date(post.publishedAt.seconds * 1000).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
                <h3 className="font-display text-xl font-bold text-primary dark:text-white">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">{post.title}</Link>
                </h3>
                <p className="mt-2 text-sm text-neutral-subtle line-clamp-3">{post.excerpt}</p>
            </div>
            <div className="mt-4 flex items-center gap-3">
                <Image
                    src={post.authorAvatar || 'https://i.pravatar.cc/150?u=' + post.authorId}
                    alt={post.authorName}
                    width={40}
                    height={40}
                    className="h-10 w-10 rounded-full object-cover"
                    data-ai-hint="author portrait"
                />
                <div>
                    <p className="text-sm font-bold text-neutral">{post.authorName}</p>
                    <p className="text-xs text-neutral-subtle">Kontributor</p>
                </div>
            </div>
        </div>
    </article>
);

const BlogCardSkeleton = () => (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white dark:border-primary/20 dark:bg-primary/5 p-4">
        <Skeleton className="aspect-video w-full rounded-lg" />
        <div className="flex flex-grow flex-col">
            <Skeleton className="mb-2 h-4 w-1/3" />
            <Skeleton className="h-6 w-full" />
            <Skeleton className="mt-2 h-4 w-full" />
            <Skeleton className="mt-1 h-4 w-3/4" />
            <div className="mt-4 flex items-center gap-3">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="w-2/3 space-y-1.5">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-3 w-1/2" />
                </div>
            </div>
        </div>
    </div>
);


export default function BlogPage() {
    const firestore = useFirestore();
    const blogQuery = useMemoFirebase(() => {
        if (!firestore) return null;
        return query(
            collection(firestore, 'blog'), 
            orderBy('publishedAt', 'desc')
        );
    }, [firestore]);

    const { data: posts, isLoading } = useCollection(blogQuery);
    
    const publishedPosts = posts?.filter(post => post.status === 'published');
    const featuredPost = publishedPosts?.[0];
    const otherPosts = publishedPosts?.slice(1);

    return (
        <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1 pt-20">
                <section className="py-20 md:py-32 bg-white dark:bg-primary/5">
                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tighter">Wawasan &amp; Inspirasi</h1>
                        <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-6">
                            Temukan artikel, berita, dan cerita terbaru dari dunia Future Skills Camp dan inovasi pendidikan.
                        </p>
                    </div>
                </section>

                <section className="py-20 md:py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {isLoading && (
                             <div className="grid grid-cols-1 gap-8">
                                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
                                    <Skeleton className="aspect-video w-full rounded-xl"/>
                                    <div className="space-y-4">
                                        <Skeleton className="h-4 w-1/4" />
                                        <Skeleton className="h-10 w-full" />
                                        <Skeleton className="h-5 w-full" />
                                        <Skeleton className="h-5 w-4/5" />
                                        <div className="flex items-center gap-4 pt-4">
                                            <Skeleton className="h-12 w-12 rounded-full" />
                                            <div className="w-1/2 space-y-2">
                                                <Skeleton className="h-5 w-full"/>
                                                <Skeleton className="h-4 w-1/2" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                             </div>
                        )}
                        {featuredPost && (
                            <article className="mb-20 grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
                                <Link href={`/blog/${featuredPost.slug}`} className="group block overflow-hidden rounded-xl">
                                     <Image
                                        src={featuredPost.imageUrl}
                                        alt={featuredPost.title}
                                        width={600}
                                        height={400}
                                        className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        data-ai-hint="featured blog post"
                                        priority
                                    />
                                </Link>
                                <div>
                                    <p className="mb-2 font-bold uppercase text-accent-1">{featuredPost.tags?.[0] || 'Unggulan'}</p>
                                    <h2 className="font-display text-3xl font-bold text-primary dark:text-white md:text-4xl">
                                        <Link href={`/blog/${featuredPost.slug}`} className="hover:underline">
                                            {featuredPost.title}
                                        </Link>
                                    </h2>
                                    <p className="mt-4 text-neutral-subtle">{featuredPost.excerpt}</p>
                                    <div className="mt-6 flex items-center gap-4">
                                         <Image
                                            src={featuredPost.authorAvatar || 'https://i.pravatar.cc/150?u=' + featuredPost.authorId}
                                            alt={featuredPost.authorName}
                                            width={48}
                                            height={48}
                                            className="h-12 w-12 rounded-full object-cover"
                                            data-ai-hint="author portrait"
                                        />
                                        <div>
                                            <p className="font-bold text-neutral">{featuredPost.authorName}</p>
                                            <p className="text-sm text-neutral-subtle">{new Date(featuredPost.publishedAt.seconds * 1000).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        )}
                        
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {isLoading ? (
                                <>
                                    <BlogCardSkeleton />
                                    <BlogCardSkeleton />
                                    <BlogCardSkeleton />
                                </>
                            ): (
                                otherPosts?.map((post) => <BlogCard key={post.id} post={post} />)
                            )}
                        </div>

                         {!isLoading && (!publishedPosts || publishedPosts.length === 0) && (
                            <div className="text-center py-10 col-span-full">
                                <p className="text-gray-500">Belum ada postingan blog.</p>
                                <p className="text-gray-400 text-sm">Silakan cek kembali nanti.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
