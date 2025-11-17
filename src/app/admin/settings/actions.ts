
'use server';

import { getFirebaseAdmin } from '@/firebase/server-init';
import { v4 as uuidv4 } from 'uuid';
import { firebaseConfig } from '@/firebase/config';

export async function uploadQrisImage(formData: FormData): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      return { success: false, message: 'File tidak ditemukan.' };
    }
    
    // Check file type and size
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return { success: false, message: 'Jenis file tidak valid. Hanya JPEG, PNG, dan WebP yang diizinkan.' };
    }

    const maxFileSize = 5 * 1024 * 1024; // 5 MB
    if (file.size > maxFileSize) {
        return { success: false, message: 'Ukuran file terlalu besar. Maksimal 5 MB.' };
    }

    const { storage } = getFirebaseAdmin();
    // Explicitly specify the bucket name
    const bucket = storage.bucket(firebaseConfig.storageBucket);

    const fileExtension = file.name.split('.').pop();
    const fileName = `public/qris/${uuidv4()}.${fileExtension}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const fileUpload = bucket.file(fileName);

    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });
    
    // Make the file public
    await fileUpload.makePublic();

    // Get the public URL
    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    return { success: true, url: publicUrl };

  } catch (error: any) {
    console.error('Gagal mengunggah file QRIS:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan di server saat mengunggah file.' };
  }
}


export async function uploadPartnerLogo(formData: FormData): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      return { success: false, message: 'File tidak ditemukan.' };
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      return { success: false, message: 'Jenis file tidak valid. Hanya JPEG, PNG, WebP, dan SVG yang diizinkan.' };
    }

    const maxFileSize = 2 * 1024 * 1024; // 2 MB
    if (file.size > maxFileSize) {
        return { success: false, message: 'Ukuran file terlalu besar. Maksimal 2 MB.' };
    }

    const { storage } = getFirebaseAdmin();
    const bucket = storage.bucket(firebaseConfig.storageBucket);

    const fileExtension = file.name.split('.').pop();
    const fileName = `partners/${uuidv4()}.${fileExtension}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const fileUpload = bucket.file(fileName);

    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });
    
    await fileUpload.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    return { success: true, url: publicUrl };

  } catch (error: any) {
    console.error('Gagal mengunggah logo mitra:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan di server saat mengunggah file.' };
  }
}

export async function uploadFooterLogo(formData: FormData): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      return { success: false, message: 'File tidak ditemukan.' };
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/svg+xml'];
    if (!allowedTypes.includes(file.type)) {
      return { success: false, message: 'Jenis file tidak valid. Hanya JPEG, PNG, WebP, dan SVG yang diizinkan.' };
    }

    const maxFileSize = 2 * 1024 * 1024; // 2 MB
    if (file.size > maxFileSize) {
        return { success: false, message: 'Ukuran file terlalu besar. Maksimal 2 MB.' };
    }

    const { storage } = getFirebaseAdmin();
    const bucket = storage.bucket(firebaseConfig.storageBucket);

    const fileExtension = file.name.split('.').pop();
    const fileName = `public/footer-logo/${uuidv4()}.${fileExtension}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const fileUpload = bucket.file(fileName);

    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });
    
    await fileUpload.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    return { success: true, url: publicUrl };

  } catch (error: any) {
    console.error('Gagal mengunggah logo footer:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan di server saat mengunggah file.' };
  }
}

export async function uploadHeroImage(formData: FormData): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      return { success: false, message: 'File tidak ditemukan.' };
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return { success: false, message: 'Jenis file tidak valid. Hanya JPEG, PNG, dan WebP yang diizinkan.' };
    }

    const maxFileSize = 5 * 1024 * 1024; // 5 MB
    if (file.size > maxFileSize) {
        return { success: false, message: 'Ukuran file terlalu besar. Maksimal 5 MB.' };
    }

    const { storage } = getFirebaseAdmin();
    const bucket = storage.bucket(firebaseConfig.storageBucket);

    const fileExtension = file.name.split('.').pop();
    const fileName = `public/hero/${uuidv4()}.${fileExtension}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const fileUpload = bucket.file(fileName);

    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });
    
    await fileUpload.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    return { success: true, url: publicUrl };

  } catch (error: any) {
    console.error('Gagal mengunggah gambar hero:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan di server saat mengunggah file.' };
  }
}

export async function uploadAboutImage(formData: FormData): Promise<{ success: boolean; url?: string; message?: string }> {
  try {
    const file = formData.get('file') as File;
    if (!file) {
      return { success: false, message: 'File tidak ditemukan.' };
    }
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return { success: false, message: 'Jenis file tidak valid. Hanya JPEG, PNG, dan WebP yang diizinkan.' };
    }

    const maxFileSize = 5 * 1024 * 1024; // 5 MB
    if (file.size > maxFileSize) {
        return { success: false, message: 'Ukuran file terlalu besar. Maksimal 5 MB.' };
    }

    const { storage } = getFirebaseAdmin();
    const bucket = storage.bucket(firebaseConfig.storageBucket);

    const fileExtension = file.name.split('.').pop();
    const fileName = `public/about/${uuidv4()}.${fileExtension}`;
    
    const buffer = Buffer.from(await file.arrayBuffer());

    const fileUpload = bucket.file(fileName);

    await fileUpload.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });
    
    await fileUpload.makePublic();

    const publicUrl = `https://storage.googleapis.com/${bucket.name}/${fileName}`;

    return { success: true, url: publicUrl };

  } catch (error: any) {
    console.error('Gagal mengunggah gambar about:', error);
    return { success: false, message: error.message || 'Terjadi kesalahan di server saat mengunggah file.' };
  }
}
