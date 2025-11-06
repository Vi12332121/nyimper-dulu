
'use client';

import React, { useState } from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth, useFirestore, useMemoFirebase } from '@/firebase';
import { GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, AuthError, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

const GoogleIcon = () => (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22.56 12.25C22.56 11.45 22.49 10.68 22.36 9.94H12V14.26H18.1C17.83 15.63 17.06 16.83 15.96 17.61V20.11H19.6C21.56 18.25 22.56 15.52 22.56 12.25Z" fill="#4285F4"/>
        <path d="M12 23C15.24 23 17.95 21.92 19.6 20.11L15.96 17.61C14.88 18.33 13.53 18.75 12 18.75C9.13 18.75 6.69 16.93 5.82 14.44H2.08V16.94C3.76 20.44 7.54 23 12 23Z" fill="#34A853"/>
        <path d="M5.82 14.44C5.59 13.73 5.45 12.98 5.45 12.25C5.45 11.52 5.59 10.77 5.82 10.06V7.56H2.08C1.29 9.12 0.75 10.64 0.75 12.25C0.75 13.86 1.29 15.38 2.08 16.94L5.82 14.44Z" fill="#FBBC05"/>
        <path d="M12 5.25C13.67 5.25 15.03 5.83 16.03 6.77L19.67 3.19C17.95 1.51 15.24 0.5 12 0.5C7.54 0.5 3.76 3.06 2.08 6.56L5.82 9.06C6.69 6.57 9.13 4.75 12 4.75V5.25Z" fill="#EA4335"/>
    </svg>
);

export default function LoginPage() {
  React.useEffect(() => {
    document.title = 'Masuk - FutureSkillsCamp';
  }, []);

  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const createUserProfileIfNotExists = async (user: User) => {
    if (!firestore) return;
    const userRef = doc(firestore, 'users', user.uid);
    const userDoc = await getDoc(userRef);
    if (!userDoc.exists()) {
      const [firstName, ...lastName] = user.displayName?.split(' ') || ['', ''];
      const profileData = {
        firebaseUid: user.uid,
        email: user.email,
        firstName: firstName,
        lastName: lastName.join(' '),
        userType: 'customer',
        createdAt: serverTimestamp(),
      };
      await setDoc(userRef, profileData);
    }
  };

  const handleSignInSuccess = async (user: User) => {
    await createUserProfileIfNotExists(user);
    router.push('/admin');
    toast({
      title: "Berhasil masuk!",
      description: "Anda telah berhasil masuk.",
    });
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      await handleSignInSuccess(userCredential.user);
    } catch (err: unknown) {
        const error = err as AuthError;
        console.error("Gagal masuk dengan email: ", error);
        let errorMessage = "Terjadi kesalahan. Silakan coba lagi.";
        if (error.code === 'auth/invalid-credential' || error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password') {
            errorMessage = "Email atau kata sandi salah. Silakan periksa kembali.";
        }
        setError(errorMessage);
        toast({
            variant: "destructive",
            title: "Gagal Masuk",
            description: errorMessage,
        });
    }
  };

  const handleGoogleSignIn = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await handleSignInSuccess(result.user);
    } catch (error) {
      console.error("Gagal masuk dengan Google: ", error);
      toast({
        variant: "destructive",
        title: "Uh oh! Terjadi kesalahan.",
        description: "Tidak dapat masuk dengan Google. Silakan coba lagi.",
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-16 md:py-24 pt-36 md:pt-44">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl md:text-3xl font-extrabold">Selamat Datang Kembali!</CardTitle>
                    <CardDescription>Masuk untuk melanjutkan petualangan Anda.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={handleEmailSignIn} suppressHydrationWarning>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input 
                                id="email" 
                                placeholder="m@example.com" 
                                required 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                suppressHydrationWarning 
                            />
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="password">Kata Sandi</Label>
                                <Link className="text-sm text-primary dark:text-accent-1 hover:underline" href="#">
                                    Lupa kata sandi?
                                </Link>
                            </div>
                            <Input 
                                id="password" 
                                required 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                suppressHydrationWarning 
                            />
                        </div>
                        {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                        <Button className="w-full h-11 bg-accent-1 text-primary font-bold hover:opacity-90" type="submit">
                            Masuk
                        </Button>
                    </form>

                    <div className="my-6 flex items-center">
                        <div className="flex-grow border-t border-gray-300 dark:border-gray-600" />
                        <span className="mx-4 text-sm text-neutral-subtle dark:text-gray-400">ATAU</span>
                        <div className="flex-grow border-t border-gray-300 dark:border-gray-600" />
                    </div>

                    <Button variant="outline" className="w-full h-11" onClick={handleGoogleSignIn}>
                        <GoogleIcon />
                        <span>Masuk dengan Google</span>
                    </Button>
                    
                    <div className="mt-6 text-center text-sm">
                        Belum punya akun?{' '}
                        <Link className="font-bold text-primary dark:text-accent-1 hover:underline" href="/register">
                            Daftar
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    