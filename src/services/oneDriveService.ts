import { getGraphClient } from '@/lib/microsoft-graph';

const FOLDER_PATH = process.env.ONEDRIVE_FOLDER_PATH || '/RBO-Evidence';

// Ensure folder exists in OneDrive
export const ensureFolder = async (folderName: string = FOLDER_PATH): Promise<string> => {
  const client = await getGraphClient();
  
  try {
    // Check if folder exists
    const folder = await client
      .api(`/me/drive/root:${folderName}`)
      .get();
    
    return folder.id;
  } catch (error: any) {
    if (error.statusCode === 404) {
      // Folder doesn't exist, create it
      const newFolder = await client
        .api('/me/drive/root/children')
        .post({
          name: folderName.replace(/^\//, ''),
          folder: {},
          '@microsoft.graph.conflictBehavior': 'fail',
        });
      
      return newFolder.id;
    }
    throw error;
  }
};

// Upload file to OneDrive
export const uploadFileToOneDrive = async (
  file: File,
  fileName: string,
  folderPath: string = FOLDER_PATH
): Promise<{ id: string; webUrl: string; downloadUrl: string }> => {
  const client = await getGraphClient();
  
  // Ensure folder exists
  await ensureFolder(folderPath);
  
  try {
    // For small files (<4MB), use simple upload
    if (file.size < 4 * 1024 * 1024) {
      const response = await client
        .api(`/me/drive/root:${folderPath}/${fileName}:/content`)
        .put(file);
      
      // Get download URL
      const downloadUrl = await getDownloadUrl(response.id);
      
      return {
        id: response.id,
        webUrl: response.webUrl,
        downloadUrl,
      };
    } else {
      // For large files, use upload session
      return await uploadLargeFile(file, fileName, folderPath);
    }
  } catch (error) {
    console.error('OneDrive upload failed:', error);
    throw new Error('Failed to upload file to OneDrive');
  }
};

// Upload large file (>4MB) with resumable upload
const uploadLargeFile = async (
  file: File,
  fileName: string,
  folderPath: string
): Promise<{ id: string; webUrl: string; downloadUrl: string }> => {
  const client = await getGraphClient();
  
  // Create upload session
  const uploadSession = await client
    .api(`/me/drive/root:${folderPath}/${fileName}:/createUploadSession`)
    .post({
      item: {
        '@microsoft.graph.conflictBehavior': 'replace',
      },
    });
  
  const uploadUrl = uploadSession.uploadUrl;
  const fileSize = file.size;
  const chunkSize = 320 * 1024; // 320KB chunks
  
  let offset = 0;
  let response;
  
  while (offset < fileSize) {
    const chunk = file.slice(offset, Math.min(offset + chunkSize, fileSize));
    const contentRange = `bytes ${offset}-${offset + chunk.size - 1}/${fileSize}`;
    
    const res = await fetch(uploadUrl, {
      method: 'PUT',
      headers: {
        'Content-Range': contentRange,
      },
      body: chunk,
    });
    
    response = await res.json();
    offset += chunk.size;
  }
  
  if (!response?.id) {
    throw new Error('Upload failed - no file ID returned');
  }
  
  const downloadUrl = await getDownloadUrl(response.id);
  
  return {
    id: response.id,
    webUrl: response.webUrl,
    downloadUrl,
  };
};

// Get direct download URL
const getDownloadUrl = async (fileId: string): Promise<string> => {
  const client = await getGraphClient();
  
  const file = await client
    .api(`/me/drive/items/${fileId}`)
    .get();
  
  return file['@microsoft.graph.downloadUrl'];
};

// Delete file from OneDrive
export const deleteFileFromOneDrive = async (fileId: string): Promise<void> => {
  const client = await getGraphClient();
  
  try {
    await client
      .api(`/me/drive/items/${fileId}`)
      .delete();
  } catch (error) {
    console.error('OneDrive delete failed:', error);
    throw new Error('Failed to delete file from OneDrive');
  }
};

// List files in folder
export const listFilesInFolder = async (
  folderPath: string = FOLDER_PATH
): Promise<any[]> => {
  const client = await getGraphClient();
  
  try {
    await ensureFolder(folderPath);
    
    const response = await client
      .api(`/me/drive/root:${folderPath}:/children`)
      .get();
    
    return response.value;
  } catch (error) {
    console.error('OneDrive list failed:', error);
    return [];
  }
};

// Get file metadata
export const getFileMetadata = async (fileId: string): Promise<any> => {
  const client = await getGraphClient();
  
  try {
    const file = await client
      .api(`/me/drive/items/${fileId}`)
      .get();
    
    return file;
  } catch (error) {
    console.error('OneDrive get metadata failed:', error);
    throw error;
  }
};

// Download file from OneDrive
export const downloadFileFromOneDrive = async (fileId: string): Promise<Blob> => {
  const client = await getGraphClient();
  
  try {
    const downloadUrl = await getDownloadUrl(fileId);
    
    const response = await fetch(downloadUrl);
    if (!response.ok) {
      throw new Error('Download failed');
    }
    
    return await response.blob();
  } catch (error) {
    console.error('OneDrive download failed:', error);
    throw new Error('Failed to download file from OneDrive');
  }
};

// Get user's OneDrive info
export const getOneDriveInfo = async () => {
  const client = await getGraphClient();
  
  try {
    const drive = await client.api('/me/drive').get();
    return {
      id: drive.id,
      name: drive.name,
      driveType: drive.driveType,
      quota: {
        total: drive.quota.total,
        used: drive.quota.used,
        remaining: drive.quota.remaining,
        deleted: drive.quota.deleted,
      },
    };
  } catch (error) {
    console.error('Failed to get OneDrive info:', error);
    throw error;
  }
};
