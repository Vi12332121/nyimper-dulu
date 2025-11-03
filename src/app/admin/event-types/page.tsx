
'use client';

import React, { useEffect, useRef } from 'react';
import { useActionState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { addEventType, deleteEventType, type State } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

const eventTypeSchema = z.object({
  name: z.string().min(3, "Nama jenis acara minimal 3 karakter."),
  description: z.string().min(10, "Deskripsi minimal 10 karakter."),
});

type FormValues = z.infer<typeof eventTypeSchema>;

const AddEventTypeForm = () => {
    const { toast } = useToast();
    const initialState: State = { message: null, errors: {} };
    const [state, dispatch] = useActionState(addEventType, initialState);
    const formRef = useRef<HTMLFormElement>(null);

    const form = useForm<FormValues>({
        resolver: zodResolver(eventTypeSchema),
        defaultValues: {
            name: "",
            description: "",
        },
    });

    useEffect(() => {
        if (state.message) {
            if (state.errors && Object.keys(state.errors).length > 0) {
                toast({
                    variant: "destructive",
                    title: "Gagal",
                    description: state.message,
                });
            } else {
                toast({
                    title: "Sukses!",
                    description: state.message,
                });
                form.reset();
                formRef.current?.reset();
            }
        }
    }, [state, toast, form]);

    const onSubmit: SubmitHandler<FormValues> = (data) => {
        const formData = new FormData();
        formData.append('name', data.name);
        formData.append('description', data.description);
        dispatch(formData);
    }
    
    return (
         <Form {...form}>
            <form
                ref={formRef}
                action={dispatch}
                className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 space-y-4"
            >
                <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Nama Jenis Acara</FormLabel>
                            <FormControl>
                                <Input placeholder="cth. Coding Camp" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="description"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Deskripsi</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Jelaskan jenis acara ini secara singkat..." {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" disabled={form.formState.isSubmitting}>
                    Tambah Jenis Acara
                </Button>
            </form>
        </Form>
    )
}

const EventTypesTable = () => {
    const firestore = useFirestore();
    const eventTypesQuery = useMemoFirebase(() => firestore ? collection(firestore, 'event-types') : null, [firestore]);
    const { data: eventTypes, isLoading, error } = useCollection(eventTypesQuery);
    const { toast } = useToast();

    const handleDelete = async (id: string) => {
        const result = await deleteEventType(id);
        if (result.success) {
            toast({
                title: "Sukses!",
                description: result.message,
            });
        } else {
            toast({
                variant: "destructive",
                title: "Gagal",
                description: result.message,
            });
        }
    };
    
    if (isLoading) return <p>Memuat jenis acara...</p>;
    if (error) return <p className="text-red-500">Gagal memuat data.</p>
    
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 mt-6">
            <table className="w-full text-left">
                <thead className="font-display">
                    <tr className="bg-gray-50 dark:bg-gray-900/50">
                        <th className="px-6 py-3 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Nama</th>
                        <th className="px-6 py-3 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Deskripsi</th>
                        <th className="px-6 py-3 text-left text-neutral dark:text-gray-300 text-xs font-bold uppercase tracking-wider">Aksi</th>
                    </tr>
                </thead>
                 <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {eventTypes && eventTypes.map((type) => (
                        <tr key={type.id}>
                            <td className="px-6 py-4 font-medium text-neutral dark:text-white">{type.name}</td>
                            <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{type.description}</td>
                            <td className="px-6 py-4">
                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="destructive" size="sm">Hapus</Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent>
                                    <AlertDialogHeader>
                                      <AlertDialogTitle>Anda yakin?</AlertDialogTitle>
                                      <AlertDialogDescription>
                                        Tindakan ini tidak dapat dibatalkan. Ini akan menghapus jenis acara secara permanen.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                      <AlertDialogCancel>Batal</AlertDialogCancel>
                                      <AlertDialogAction onClick={() => handleDelete(type.id)}>Hapus</AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                            </td>
                        </tr>
                    ))}
                 </tbody>
            </table>
            {(!eventTypes || eventTypes.length === 0) && <p className="text-center py-10 text-gray-500">Belum ada jenis acara yang dibuat.</p>}
        </div>
    )
}

export default function AdminEventTypesPage() {
    return (
        <div className="flex-1 p-8 overflow-y-auto">
            <div className="flex flex-wrap justify-between items-center gap-3 pb-6 font-display">
                <div className="flex min-w-72 flex-col gap-2">
                    <p className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em]">Jenis Acara</p>
                    <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola semua jenis acara untuk organisasi Anda.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <AddEventTypeForm />
                </div>
                <div className="lg:col-span-2">
                    <EventTypesTable />
                </div>
            </div>
        </div>
    );
}

    