
'use client';

import React, { useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { useRouter } from 'next/navigation';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { addUser, AddUserState } from '@/app/admin/users/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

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
  roles: z.array(z.string()).refine(value => value.some(item => item), {
    message: "Anda harus memilih setidaknya satu peran.",
  }),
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
            roles: [],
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
        } else if (result.errors?._form) {
            toast({
                variant: 'destructive',
                title: "Gagal Membuat Pengguna",
                description: result.errors._form.join(', '),
            });
        }
    };
    
    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        toast({ title: 'Disalin!', description: 'Kata sandi sementara telah disalin ke clipboard.' });
    }

    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="max-w-2xl mx-auto">
                <h1 className="text-primary dark:text-white text-3xl font-extrabold font-display mb-6">Tambah Pengguna Baru</h1>
                
                {formState?.success && formState.password && (
                    <Alert className="mb-6">
                        <AlertTitle className="font-bold">Pengguna Berhasil Dibuat!</AlertTitle>
                        <AlertDescription>
                            <p>Kata sandi sementara untuk pengguna ini adalah:</p>
                            <div className="flex items-center gap-2 mt-2 p-2 bg-muted rounded-md">
                                <code className="font-mono text-sm font-semibold">{formState.password}</code>
                                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => copyToClipboard(formState.password!)}>
                                    <span className="material-symbols-outlined text-base">content_copy</span>
                                </Button>
                            </div>
                            <p className="mt-2 text-xs">Harap berikan kata sandi ini kepada pengguna. Mereka akan diminta untuk mengubahnya saat pertama kali masuk.</p>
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
                                name="roles"
                                render={() => (
                                    <FormItem>
                                        <FormLabel>Peran</FormLabel>
                                        <FormDescription>Pilih satu atau lebih peran untuk pengguna ini.</FormDescription>
                                        <div className="grid grid-cols-2 gap-4 pt-2">
                                            {roles.map((role) => (
                                                <FormField
                                                    key={role}
                                                    control={form.control}
                                                    name="roles"
                                                    render={({ field }) => {
                                                        return (
                                                            <FormItem key={role} className="flex flex-row items-start space-x-3 space-y-0">
                                                                <FormControl>
                                                                    <Checkbox
                                                                        checked={field.value?.includes(role)}
                                                                        onCheckedChange={(checked) => {
                                                                            return checked
                                                                                ? field.onChange([...field.value, role])
                                                                                : field.onChange(field.value?.filter((value) => value !== role));
                                                                        }}
                                                                    />
                                                                </FormControl>
                                                                <FormLabel className="font-normal capitalize">{role.replace('-', ' ')}</FormLabel>
                                                            </FormItem>
                                                        );
                                                    }}
                                                />
                                            ))}
                                        </div>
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
