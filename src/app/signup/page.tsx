'use client';

import React, { useState } from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth, useFirestore } from '@/firebase';
import { createUserWithEmailAndPassword, sendEmailVerification, AuthError, User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

export default function SignUpPage() {
  React.useEffect(() => {
    document.title = 'Daftar - FutureSkillsCamp';
  }, []);

  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    if (password.length < 6) {
        setError("Kata sandi minimal harus 6 karakter.");
        setIsSubmitting(false);
        return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await sendEmailVerification(user);

      if (firestore) {
        const userRef = doc(firestore, 'users', user.uid);
        const profileData = {
          firebaseUid: user.uid,
          email: user.email,
          firstName: firstName,
          lastName: lastName,
          userType: 'customer',
          createdAt: serverTimestamp(),
          roles: ['PenggunaCamp'],
        };
        await setDoc(userRef, profileData);
      }

      toast({
        title: "Pendaftaran Berhasil!",
        description: "Silakan periksa email Anda untuk memverifikasi akun Anda.",
      });

      router.push('/dashboard');

    } catch (err: unknown) {
        const error = err as AuthError;
        console.error("Gagal mendaftar:", error);
        let errorMessage = "Terjadi kesalahan. Silakan coba lagi.";
        if (error.code === 'auth/email-already-in-use') {
            errorMessage = "Alamat email ini sudah terdaftar.";
        }
        setError(errorMessage);
        toast({
            variant: "destructive",
            title: "Gagal Mendaftar",
            description: errorMessage,
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 flex items-center justify-center py-16 md:py-24 pt-36 md:pt-44">
        <div className="max-w-md w-full mx-auto px-4 sm:px-6 lg:px-8">
            <Card>
                <CardHeader className="text-center">
                    <CardTitle className="text-2xl md:text-3xl font-extrabold">Buat Akun Baru</CardTitle>
                    <CardDescription>Mulai petualangan belajar Anda hari ini.</CardDescription>
                </CardHeader>
                <CardContent>
                    <form className="space-y-4" onSubmit={handleSignUp}>
                         <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="firstName">Nama Depan</Label>
                                <Input 
                                    id="firstName" 
                                    placeholder="Budi" 
                                    required 
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="lastName">Nama Belakang</Label>
                                <Input 
                                    id="lastName" 
                                    placeholder="Santoso" 
                                    required 
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input 
                                id="email" 
                                placeholder="email@contoh.com" 
                                required 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Kata Sandi</Label>
                            <Input 
                                id="password" 
                                required 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <p className="text-xs text-neutral-subtle">Minimal 6 karakter.</p>
                        </div>
                        {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                        <Button className="w-full h-11 bg-accent-1 text-primary font-bold hover:opacity-90" type="submit" disabled={isSubmitting}>
                            {isSubmitting ? 'Mendaftar...' : 'Daftar'}
                        </Button>
                    </form>
                    
                    <div className="mt-6 text-center text-sm">
                        Sudah punya akun?{' '}
                        <Link className="font-bold text-primary dark:text-accent-1 hover:underline" href="/login">
                            Masuk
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
