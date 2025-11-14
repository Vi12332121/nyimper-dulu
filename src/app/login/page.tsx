'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth, useFirestore, useMemoFirebase } from '@/firebase';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';

declare global {
  interface Window {
    recaptchaVerifier?: RecaptchaVerifier;
    confirmationResult?: ConfirmationResult;
  }
}

export default function LoginPage() {
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'Masuk - FutureSkillsCamp';
    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
        'size': 'invisible',
        'callback': (response: any) => {
          // reCAPTCHA solved, allow signInWithPhoneNumber.
        }
      });
    }
  }, [auth]);

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    // Format phone number to E.164
    const formattedPhoneNumber = `+${phoneNumber.replace(/\D/g, '')}`;
    if (!/^\+[1-9]\d{1,14}$/.test(formattedPhoneNumber)) {
        setError("Format nomor telepon tidak valid. Gunakan format internasional (cth: +6281234567890).");
        setIsSubmitting(false);
        return;
    }

    try {
      const appVerifier = window.recaptchaVerifier!;
      const confirmationResult = await signInWithPhoneNumber(auth, formattedPhoneNumber, appVerifier);
      window.confirmationResult = confirmationResult;
      setStep('otp');
      toast({
        title: 'Kode OTP Terkirim',
        description: `Kami telah mengirimkan kode ke ${formattedPhoneNumber}.`,
      });
    } catch (err: any) {
      console.error("Gagal mengirim OTP:", err);
      let message = "Gagal mengirim kode OTP. Silakan coba lagi.";
      if (err.code === 'auth/invalid-phone-number') {
        message = "Nomor telepon tidak valid.";
      } else if (err.code === 'auth/too-many-requests') {
          message = "Terlalu banyak percobaan. Silakan coba lagi nanti.";
      }
      setError(message);
      toast({
        variant: "destructive",
        title: "Gagal",
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    if (!window.confirmationResult) {
      setError("Sesi verifikasi telah berakhir. Silakan minta kode OTP baru.");
      setIsSubmitting(false);
      setStep('phone');
      return;
    }

    try {
      const result = await window.confirmationResult.confirm(otp);
      const user = result.user;

      // Check if user profile exists, if not, create one.
      if (firestore) {
        const userRef = doc(firestore, 'users', user.uid);
        const userDoc = await getDoc(userRef);
        if (!userDoc.exists()) {
          const profileData = {
            firebaseUid: user.uid,
            phone: user.phoneNumber,
            userType: 'customer',
            roles: ['PenggunaCamp'],
            createdAt: serverTimestamp(),
          };
          await setDoc(userRef, profileData);
        }
      }

      toast({
        title: "Berhasil Masuk!",
        description: "Anda telah berhasil masuk ke akun Anda.",
      });
      router.push('/dashboard');
    } catch (err: any) {
      console.error("Gagal verifikasi OTP:", err);
      let message = "Gagal memverifikasi kode OTP.";
      if (err.code === 'auth/invalid-verification-code') {
          message = "Kode OTP yang Anda masukkan salah.";
      } else if (err.code === 'auth/code-expired') {
          message = "Kode OTP telah kedaluwarsa. Silakan minta kode baru.";
      }
      setError(message);
      toast({
        variant: "destructive",
        title: "Verifikasi Gagal",
        description: message,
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
              <CardTitle className="text-2xl md:text-3xl font-extrabold">Masuk atau Daftar</CardTitle>
              <CardDescription>Gunakan nomor telepon Anda untuk melanjutkan.</CardDescription>
            </CardHeader>
            <CardContent>
              {step === 'phone' ? (
                <form className="space-y-4" onSubmit={handlePhoneSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor Telepon</Label>
                    <Input
                      id="phone"
                      placeholder="+62 812 3456 7890"
                      required
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                     <p className="text-xs text-neutral-subtle">Gunakan format internasional.</p>
                  </div>
                  {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                  <Button className="w-full h-11 bg-accent-1 text-primary font-bold hover:opacity-90" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Mengirim...' : 'Kirim Kode OTP'}
                  </Button>
                </form>
              ) : (
                <form className="space-y-4" onSubmit={handleOtpSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="otp">Kode OTP</Label>
                    <Input
                      id="otp"
                      placeholder="XXXXXX"
                      required
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                    />
                    <p className="text-xs text-neutral-subtle">Masukkan 6 digit kode yang Anda terima.</p>
                  </div>
                  {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                  <Button className="w-full h-11 bg-accent-1 text-primary font-bold hover:opacity-90" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Memverifikasi...' : 'Masuk'}
                  </Button>
                   <Button variant="link" className="text-sm w-full" onClick={() => { setStep('phone'); setError(null); }}>
                      Salah nomor telepon?
                  </Button>
                </form>
              )}
               <div id="recaptcha-container"></div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
