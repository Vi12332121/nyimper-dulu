
'use client';

import React from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function SeoSettings() {

    return (
        <Card>
            <CardHeader>
                <CardTitle>Pengaturan SEO</CardTitle>
                <CardDescription>
                    Kelola pengaturan SEO umum untuk situs web Anda.
                </CardDescription>
            </CardHeader>
            <CardContent>
                 <form className="space-y-6">
                    <div>
                        <label htmlFor="siteTitle" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Judul Situs</label>
                        <Input id="siteTitle" placeholder="cth. FutureSkills Camp" className="mt-1" />
                    </div>
                     <div>
                        <label htmlFor="metaDescription" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Deskripsi Meta</label>
                        <Textarea id="metaDescription" placeholder="Deskripsi singkat tentang situs Anda untuk mesin pencari." className="mt-1" />
                    </div>
                     <div className="flex justify-end">
                        <Button type="submit" className="bg-primary text-white">
                            Simpan Perubahan
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
