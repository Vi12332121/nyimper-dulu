'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Header from '@/components/landing/header';
import Footer from '@/components/landing/footer';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { useSearchParams } from 'next/navigation';
import { useDoc, useFirestore, useMemoFirebase, useUser } from '@/firebase';
import { addDoc, collection, doc, serverTimestamp } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FirestorePermissionError } from '@/firebase/errors';
import { errorEmitter } from '@/firebase/error-emitter';

const registrationSchema = z.object({
  eventId: z.string().min(1),
  eventName: z.string().min(1),
  eventPrice: z.coerce.number(),
  userId: z.string().optional().nullable(),
  studentName: z.string().min(3, "Nama siswa wajib diisi"),
  studentDob: z.string().min(1, "Tanggal lahir siswa wajib diisi"),
  studentSchool: z.string().optional(),
  studentGrade: z.string().optional(),
  parentName: z.string().min(3, "Nama orang tua wajib diisi"),
  parentEmail: z.string().email("Email orang tua tidak valid"),
  parentPhone: z.string().min(10, "Nomor telepon tidak valid"),
  softSkills: z.array(z.string()).optional(),
  terms: z.boolean().refine(val => val === true, {
    message: 'Anda harus menyetujui Syarat & Ketentuan.',
  }),
});

type RegistrationFormValues = z.infer<typeof registrationSchema>;


const ProgressStep = ({
  step,
  title,
  isActive,
  isLast = false,
}: {
  step: number;
  title: string;
  isActive: boolean;
  isLast?: boolean;
}) => {
  return (
    <>
      <div className="flex flex-col items-center relative">
        <div
          className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-bold text-lg ${
            isActive
              ? 'bg-primary text-white'
              : 'bg-gray-200 dark:bg-gray-700 text-neutral dark:text-gray-400'
          }`}
        >
          {step}
        </div>
        <p
          className={`text-xs mt-2 absolute top-10 whitespace-nowrap ${
            isActive
              ? 'font-bold text-primary dark:text-white'
              : 'font-medium text-neutral dark:text-gray-400'
          }`}
        >
          {title}
        </p>
      </div>
      {!isLast && (
        <div
          className={`flex-auto border-t-2 mx-4 ${
            isActive ? 'border-primary' : 'border-gray-200 dark:border-gray-700'
          }`}
        ></div>
      )}
    </>
  );
};

const StudentInfoForm = ({ register, errors }: { register: any, errors: any }) => {
  return (
    <div className="p-8 bg-white dark:bg-primary/5 rounded-xl shadow-sm">
      <h2 className="font-display text-2xl font-bold text-primary dark:text-white mb-6">
        1. Informasi Siswa &amp; Orang Tua
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label
            className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
            htmlFor="student-name"
          >
            Nama Lengkap Siswa
          </Label>
          <Input id="student-name" {...register("studentName")} placeholder="Contoh: Budi Santoso" type="text" />
          {errors.studentName && <p className="text-red-500 text-xs mt-1">{errors.studentName.message}</p>}
        </div>
        <div>
          <Label
            className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
            htmlFor="student-dob"
          >
            Tanggal Lahir Siswa
          </Label>
          <Input id="student-dob" {...register("studentDob")} type="date" />
           {errors.studentDob && <p className="text-red-500 text-xs mt-1">{errors.studentDob.message}</p>}
        </div>
        <div>
            <Label
                className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
                htmlFor="student-school"
            >
                Asal Sekolah
            </Label>
            <Input
                id="student-school"
                {...register("studentSchool")}
                placeholder="Contoh: SMPN 1 Jakarta"
                type="text"
            />
            {errors.studentSchool && <p className="text-red-500 text-xs mt-1">{errors.studentSchool.message}</p>}
        </div>
        <div>
            <Label
                className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
                htmlFor="student-grade"
            >
                Kelas
            </Label>
            <Input
                id="student-grade"
                {...register("studentGrade")}
                placeholder="Contoh: 8 atau 2 SMP"
                type="text"
            />
            {errors.studentGrade && <p className="text-red-500 text-xs mt-1">{errors.studentGrade.message}</p>}
        </div>
        <div>
          <Label
            className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
            htmlFor="parent-name"
          >
            Nama Orang Tua/Wali
          </Label>
          <Input id="parent-name" {...register("parentName")} placeholder="Contoh: Siti Aminah" type="text" />
          {errors.parentName && <p className="text-red-500 text-xs mt-1">{errors.parentName.message}</p>}
        </div>
        <div>
          <Label
            className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
            htmlFor="parent-email"
          >
            Email Orang Tua/Wali
          </Label>
          <Input id="parent-email" {...register("parentEmail")} placeholder="email@contoh.com" type="email" />
          {errors.parentEmail && <p className="text-red-500 text-xs mt-1">{errors.parentEmail.message}</p>}
        </div>
        <div className="md:col-span-2">
          <Label
            className="block text-sm font-bold text-primary dark:text-gray-300 mb-2"
            htmlFor="parent-phone"
          >
            Nomor Telepon
          </Label>
          <Input id="parent-phone" {...register("parentPhone")} placeholder="081234567890" type="tel" />
          {errors.parentPhone && <p className="text-red-500 text-xs mt-1">{errors.parentPhone.message}</p>}
        </div>
      </div>
    </div>
  );
};

const SoftSkillsForm = ({ register }: { register: any }) => {
    const skills = ["Kepemimpinan", "Kerja Tim", "Berpikir Kritis", "Kreativitas", "Komunikasi"];
    return (
        <div className="p-8 bg-white dark:bg-primary/5 rounded-xl shadow-sm">
            <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-1">Minat Soft Skill (Opsional)</h3>
            <p className="text-sm text-neutral dark:text-gray-400 mb-4">Pilih hingga 2 area yang paling diminati anak Anda.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map(skill => (
                    <Label key={skill} className="flex items-center gap-3 p-3 border-2 border-gray-200 dark:border-gray-600 rounded-lg cursor-pointer has-[:checked]:border-accent-2 has-[:checked]:bg-accent-2/10">
                        <Checkbox {...register("softSkills")} value={skill} className="rounded text-accent-2 focus:ring-accent-2/50" />
                        <span className="font-medium text-neutral dark:text-gray-300">{skill}</span>
                    </Label>
                ))}
            </div>
      </div>
    )
}

const OrderSummary = ({ eventData, isLoading, register, errors, isSubmitting }: { eventData: any, isLoading: boolean, register: any, errors: any, isSubmitting: boolean }) => {
    const { user } = useUser();
    const [registrationFee, setRegistrationFee] = useState<number>(0);
    const [isFeeLoading, setIsFeeLoading] = useState(true);
    const firestore = useFirestore();

    const settingsRef = useMemoFirebase(() => firestore ? doc(firestore, 'settings', 'registration') : null, [firestore]);
    const { data: settingsData } = useDoc(settingsRef);

    useEffect(() => {
        if (settingsData && settingsData.fee !== undefined) {
            setRegistrationFee(settingsData.fee);
            setIsFeeLoading(false);
        } else if (settingsData === null) {
            setIsFeeLoading(false);
        }
    }, [settingsData]);
    
    const total = (eventData?.price || 0) + registrationFee;

    if (isLoading) {
        return (
            <div className="sticky top-28 bg-white dark:bg-primary/5 p-8 rounded-xl shadow-sm">
                <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-6">Ringkasan Pendaftaran</h3>
                <div className="space-y-4">
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-12 w-full" />
                </div>
                <div className="border-t my-6 border-gray-200 dark:border-gray-700"></div>
                <div className="space-y-2">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-full" />
                </div>
                <div className="border-t my-6 border-gray-200 dark:border-gray-700"></div>
                <Skeleton className="h-8 w-1/2 mb-6" />
                <Skeleton className="h-12 w-full" />
            </div>
        )
    }

    return (
        <div className="sticky top-28 bg-white dark:bg-primary/5 p-8 rounded-xl shadow-sm">
            <h3 className="font-display text-xl font-bold text-primary dark:text-white mb-6">Ringkasan Pendaftaran</h3>
            {eventData ? (
                <>
                    <input type="hidden" {...register("eventId")} value={eventData.id} />
                    <input type="hidden" {...register("eventName")} value={eventData.name} />
                    <input type="hidden" {...register("eventPrice")} value={eventData.price} />
                    {user && <input type="hidden" {...register("userId")} value={user.uid} />}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <span className="font-bold text-neutral dark:text-gray-300">Camp Pilihan:</span>
                        </div>
                        <div className="flex items-start gap-4 p-4 border rounded-lg bg-background-light dark:bg-background-dark dark:border-gray-700">
                            <span className="material-symbols-outlined text-3xl text-accent-1 mt-1">code</span>
                            <div>
                                <p className="font-display font-bold text-primary dark:text-white">{eventData.name}</p>
                                <p className="text-sm text-neutral dark:text-gray-400">{new Date(eventData.startDate).toLocaleDateString('id-ID', { day: '2-digit', month: 'long' })} - {new Date(eventData.endDate).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                            </div>
                        </div>
                    </div>
                    <div className="border-t my-6 border-gray-200 dark:border-gray-700"></div>
                    <div className="space-y-2">
                        <div className="flex justify-between">
                            <span className="text-neutral dark:text-gray-400">Biaya Camp</span>
                            <span className="font-medium text-neutral dark:text-gray-300">Rp {eventData.price.toLocaleString('id-ID')}</span>
                        </div>
                         {isFeeLoading ? <Skeleton className="h-5 w-1/2" /> :
                        <div className="flex justify-between">
                            <span className="text-neutral dark:text-gray-400">Biaya Pendaftaran</span>
                            <span className="font-medium text-neutral dark:text-gray-300">Rp {registrationFee.toLocaleString('id-ID')}</span>
                        </div>
                        }
                    </div>
                    <div className="border-t my-6 border-gray-200 dark:border-gray-700"></div>
                    <div className="flex justify-between items-center mb-6">
                        <span className="text-lg font-bold text-primary dark:text-white">Total</span>
                        {isFeeLoading ? <Skeleton className="h-8 w-1/3" /> :
                        <span className="text-2xl font-extrabold text-primary dark:text-white">Rp {total.toLocaleString('id-ID')}</span>
                        }
                    </div>
                </>
            ) : (
                <p className="text-neutral dark:text-gray-400 text-center">Silakan pilih acara terlebih dahulu.</p>
            )}

            <div className="mt-4">
                <div className="flex items-start gap-3">
                    <Checkbox id="terms" {...register("terms")} className="mt-1 h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary/50" />
                    <label className="text-xs text-neutral dark:text-gray-400" htmlFor="terms">Saya telah membaca dan menyetujui <a className="font-bold text-primary dark:text-accent-1 hover:underline" href="#">Syarat &amp; Ketentuan</a> yang berlaku.</label>
                </div>
                 {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms.message}</p>}
            </div>
             <Button
              type="submit"
              className="mt-6 w-full h-12 px-6 bg-accent-1 text-primary text-base font-bold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isSubmitting || !eventData}
            >
              {isSubmitting ? 'Memproses...' : 'Lanjut ke Pembayaran'}
            </Button>
        </div>
    )
}

const RegistrationContent = () => {
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const eventId = searchParams.get('eventId');
  const firestore = useFirestore();
  const { user } = useUser();

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<RegistrationFormValues>({
    resolver: zodResolver(registrationSchema),
  });

  const eventRef = useMemoFirebase(() => {
    if (!firestore || !eventId) return null;
    return doc(firestore, 'events', eventId);
  }, [firestore, eventId]);

  const { data: eventData, isLoading } = useDoc(eventRef);
  
  const settingsRef = useMemoFirebase(() => firestore ? doc(firestore, 'settings', 'registration') : null, [firestore]);
  const { data: settingsData } = useDoc(settingsRef);


  const onSubmit = async (data: RegistrationFormValues) => {
    const registrationsCollection = collection(firestore, 'registrations');
    const registrationFee = settingsData?.fee || 0;
    const totalAmount = data.eventPrice + registrationFee;
    
    const registrationData = {
      ...data,
      userId: user?.uid || null,
      registrationFee,
      totalAmount,
      status: 'pending-payment',
      paymentStatus: 'unpaid',
      createdAt: serverTimestamp(),
    };
    
    // Remove terms from data to be saved
    const { terms, ...dbData } = registrationData;

    try {
        const docRef = await addDoc(registrationsCollection, dbData);
        toast({
            title: "Sukses!",
            description: `Pendaftaran berhasil dengan ID: ${docRef.id}. Silakan lanjutkan ke pembayaran.`
        });
        reset();
    } catch (serverError) {
        console.error("Gagal membuat pendaftaran:", serverError);
        const permissionError = new FirestorePermissionError({
            path: registrationsCollection.path,
            operation: 'create',
            requestResourceData: dbData,
          });
        errorEmitter.emit('permission-error', permissionError);
        toast({
            variant: "destructive",
            title: "Gagal!",
            description: "Gagal membuat pendaftaran. Anda mungkin tidak memiliki izin."
        })
    }
  };

  return (
    <main className="flex-1 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="font-display text-primary dark:text-white text-4xl md:text-5xl font-extrabold leading-tight tracking-tighter">
            Pendaftaran Camp
          </h1>
          <p className="font-body text-neutral dark:text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mt-4">
            Selesaikan pendaftaran dalam beberapa langkah mudah untuk
            mengamankan tempat anak Anda.
          </p>
        </div>
        <div className="mb-12">
          <div className="flex items-center">
            <ProgressStep step={1} title="Info Siswa" isActive={true} />
            <ProgressStep step={2} title="Pembayaran" isActive={false} />
            <ProgressStep step={3} title="Konfirmasi" isActive={false} isLast={true} />
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                <div className="space-y-8">
                <StudentInfoForm register={register} errors={errors} />
                <SoftSkillsForm register={register} />
                </div>
            </div>
            <div className="lg:col-span-1">
                <OrderSummary eventData={eventData} isLoading={isLoading} register={register} errors={errors} isSubmitting={isSubmitting} />
            </div>
            </div>
        </form>
      </div>
    </main>
  );
}


export default function RegistrationPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Suspense fallback={<div>Memuat...</div>}>
        <RegistrationContent />
      </Suspense>
      <Footer />
    </div>
  );
}
