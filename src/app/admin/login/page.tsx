'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Logo from '@/components/logo';

const loginSchema = z.object({
  email: z.string().email("Alamat email tidak valid."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AdminLoginPage() {
    const router = useRouter();
    const { toast } = useToast();
    const auth = useAuth();
    const [error, setError] = useState<string | null>(null);

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit = async (data: LoginFormValues) => {
        setError(null);
        try {
            await signInWithEmailAndPassword(auth, data.email, data.password);
            toast({
                title: "Login Berhasil!",
                description: "Anda akan diarahkan ke dasbor.",
            });
            router.push('/admin');
        } catch (err: any) {
            let message = "Email atau kata sandi salah.";
            if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
                message = "Email atau kata sandi yang Anda masukkan salah.";
            } else if (err.code === 'auth/too-many-requests') {
                message = "Terlalu banyak percobaan login. Coba lagi nanti.";
            }
            console.error("Login Gagal:", err);
            setError(message);
            toast({
                variant: 'destructive',
                title: "Login Gagal",
                description: message,
            });
        }
    };
    
    return (
        <div className="flex flex-col min-h-screen items-center justify-center bg-gray-100 dark:bg-background-dark p-4">
            <div className="max-w-md w-full">
                 <div className="mb-8 text-center">
                    <Logo className="justify-center" />
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold text-center">Admin Login</CardTitle>
                        <CardDescription className="text-center">
                            Masukkan kredensial Anda untuk mengakses dasbor.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                                <FormField
                                    control={form.control}
                                    name="email"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl>
                                                <Input type="email" placeholder="admin@example.com" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="password"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Kata Sandi</FormLabel>
                                            <FormControl>
                                                <Input type="password" placeholder="********" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                {error && (
                                     <p className="text-sm font-medium text-destructive">{error}</p>
                                )}
                                <Button type="submit" className="w-full bg-primary text-white" disabled={form.formState.isSubmitting}>
                                    {form.formState.isSubmitting ? 'Memproses...' : 'Login'}
                                </Button>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
