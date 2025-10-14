import { useState } from 'react';
import { uploadFileToOneDrive, deleteFileFromOneDrive, getOneDriveInfo } from '@/services/oneDriveService';

interface OneDriveFile {
  id: string;
  webUrl: string;
  downloadUrl: string;
  fileName: string;
}

export const useOneDriveStorage = () => {
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const uploadFile = async (file: File, evidenceId: number): Promise<OneDriveFile> => {
    setUploading(true);
    setUploadProgress(0);

    try {
      // Create unique filename
      const timestamp = Date.now();
      const fileName = `evidence_${evidenceId}_${timestamp}_${file.name}`;

      // Upload to OneDrive
      const result = await uploadFileToOneDrive(file, fileName);

      setUploadProgress(100);

      return {
        id: result.id,
        webUrl: result.webUrl,
        downloadUrl: result.downloadUrl,
        fileName: file.name,
      };
    } catch (error) {
      console.error('Upload failed:', error);
      throw new Error('Failed to upload file to OneDrive');
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const deleteFile = async (fileId: string): Promise<void> => {
    try {
      await deleteFileFromOneDrive(fileId);
    } catch (error) {
      console.error('Delete failed:', error);
      throw new Error('Failed to delete file from OneDrive');
    }
  };

  const getStorageInfo = async () => {
    try {
      return await getOneDriveInfo();
    } catch (error) {
      console.error('Failed to get storage info:', error);
      return null;
    }
  };

  return {
    uploadFile,
    deleteFile,
    getStorageInfo,
    uploading,
    uploadProgress,
  };
};
