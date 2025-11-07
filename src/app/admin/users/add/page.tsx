
'use client';

import React, { useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { addUser, AddUserState } from '@/app/admin/users/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const roles = [
  "super-admin",
  "camp-admin",
  "content-admin",
  "purchasing-admin"
];

const addUserSchema = z.object({
  firstName: z.string().min(1, "Nama depan wajib diisi."),
  lastName: z.string().min(1, "Nama belakang wajib diisi."),
  email: z.string().email("Alamat email tidak valid."),
  password: z.string().min(6, "Kata sandi minimal 6 karakter."),
  role: z.string().min(1, "Peran harus dipilih."),
});

type AddUserFormValues = z.infer<typeof addUserSchema>;

export default function AddUserPage() {
    const router = useRouter();
    const { toast } = useToast();
    const [formState, setFormState] = useState<AddUserState | undefined>();

    const form = useForm<AddUserFormValues>({
        resolver: zodResolver(addUserSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
            role: '',
        },
    });

    const onSubmit = async (data: AddUserFormValues) => {
        const result = await addUser(data);
        setFormState(result);

        if (result.success) {
            toast({
                title: "Pengguna Dibuat!",
                description: "Pengguna baru telah berhasil dibuat.",
            });
             router.push('/admin/users');
        } else if (result.errors?._form) {
            toast({
                variant: 'destructive',
                title: "Gagal Membuat Pengguna",
                description: result.errors._form.join(', '),
            });
        }
    };
    
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Tambah Pengguna Baru</h1>
                
                {formState?.success && (
                    <Alert className="mb-6">
                        <AlertTitle className="font-bold">Pengguna Berhasil Dibuat!</AlertTitle>
                        <AlertDescription>
                            <p>Pengguna admin baru telah berhasil ditambahkan.</p>
                            <Button className="mt-4" onClick={() => router.push('/admin/users')}>Kembali ke Daftar Pengguna</Button>
                        </AlertDescription>
                    </Alert>
                )}
                
                {!formState?.success && (
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-lg border">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormField
                                    control={form.control}
                                    name="firstName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Depan</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="lastName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nama Belakang</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>
                             <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email</FormLabel>
                                        <FormControl><Input type="email" {...field} /></FormControl>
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
                                        <FormControl><Input type="password" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="role"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Peran</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Pilih peran..." />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {roles.map((role) => (
                                                    <SelectItem key={role} value={role} className="capitalize">{role.replace('-', ' ')}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormDescription>Pilih satu peran untuk pengguna ini.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                             {formState?.errors?._form && (
                                <Alert variant="destructive">
                                    <AlertDescription>{formState.errors._form.join(', ')}</AlertDescription>
                                </Alert>
                            )}

                            <div className="flex justify-end items-center gap-4 pt-4">
                                <Button variant="outline" type="button" onClick={() => router.back()}>
                                    Batal
                                </Button>
                                <Button type="submit" className="bg-accent-1 text-primary" disabled={form.formState.isSubmitting}>
                                    {form.formState.isSubmitting ? 'Membuat...' : 'Buat Pengguna'}
                                </Button>
                            </div>
                        </form>
                    </Form>
                )}
            </div>
        </div>
    );
}
