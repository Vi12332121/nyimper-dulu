'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import PaymentSettings from "@/components/admin/settings-payment";
import SeoSettings from "@/components/admin/settings-seo";
import WebsiteSettings from "@/components/admin/settings-website";

export default function SettingsPage() {
  return (
    <div className="flex-1 p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col gap-2 mb-8">
            <h1 className="text-primary dark:text-white text-3xl font-extrabold leading-tight tracking-[-0.033em] font-display">Pengaturan</h1>
            <p className="text-gray-500 dark:text-gray-400 text-base font-normal leading-normal">Kelola pengaturan umum untuk aplikasi Anda.</p>
        </div>

        <Tabs defaultValue="website" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="website">Website</TabsTrigger>
            <TabsTrigger value="payment">Pembayaran</TabsTrigger>
            <TabsTrigger value="seo">SEO</TabsTrigger>
          </TabsList>
           <TabsContent value="website" className="mt-6">
            <WebsiteSettings />
          </TabsContent>
          <TabsContent value="payment">
            <PaymentSettings />
          </TabsContent>
          <TabsContent value="seo">
            <SeoSettings />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
