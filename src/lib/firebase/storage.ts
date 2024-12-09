import {
  ref,
  uploadBytesResumable,
  getDownloadURL,
  deleteObject,
  listAll,
  StorageReference
} from 'firebase/storage';
import { storage } from './config';
import { toast } from 'sonner';

export async function uploadFile(
  path: string,
  file: File,
  metadata?: { contentType?: string }
): Promise<string> {
  return new Promise((resolve, reject) => {
    const storageRef = ref(storage, path);
    const uploadTask = uploadBytesResumable(storageRef, file, metadata);

    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        toast.loading(`Uploading: ${Math.round(progress)}%`, {
          id: 'upload-progress',
        });
      },
      (error) => {
        toast.error('Upload failed', { id: 'upload-progress' });
        reject(error);
      },
      async () => {
        try {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          toast.success('Upload complete', { id: 'upload-progress' });
          resolve(downloadURL);
        } catch (error) {
          toast.error('Failed to get download URL', { id: 'upload-progress' });
          reject(error);
        }
      }
    );
  });
}

export async function deleteFile(path: string): Promise<void> {
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
  } catch (error) {
    console.error('Error deleting file:', error);
    throw error;
  }
}

export async function listFiles(path: string): Promise<StorageReference[]> {
  try {
    const storageRef = ref(storage, path);
    const result = await listAll(storageRef);
    return result.items;
  } catch (error) {
    console.error('Error listing files:', error);
    throw error;
  }
}

export async function getFileUrl(path: string): Promise<string> {
  try {
    const storageRef = ref(storage, path);
    return await getDownloadURL(storageRef);
  } catch (error) {
    console.error('Error getting file URL:', error);
    throw error;
  }
}