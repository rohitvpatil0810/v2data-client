import { API_BASE_URL } from '@/lib/site';
import { getAccessToken } from '@/lib/auth/tokens';
import { ApiError, apiRequest } from './client';
import type { ApiEnvelope, FileUploadResponse } from './types';

/**
 * Multipart upload with real progress. XMLHttpRequest is used because fetch
 * cannot report upload progress; the backend field name is `audio`.
 */
export function uploadAudio(
  file: File,
  onProgress: (percent: number) => void,
): Promise<FileUploadResponse> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append('audio', file);

    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_BASE_URL}/files`);
    const token = getAccessToken();
    if (token) xhr.setRequestHeader('Authorization', `Bearer ${token}`);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        onProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = () => {
      try {
        const envelope = JSON.parse(xhr.responseText) as ApiEnvelope<FileUploadResponse>;
        if (xhr.status >= 200 && xhr.status < 300 && envelope.data) {
          resolve(envelope.data);
        } else {
          reject(
            new ApiError(
              envelope.message || 'Upload failed. Please try again.',
              xhr.status,
            ),
          );
        }
      } catch {
        reject(new ApiError('Upload failed. Please try again.', xhr.status));
      }
    };

    xhr.onerror = () => reject(new ApiError('Upload failed. Check your connection and try again.', 0));
    xhr.send(formData);
  });
}

export function getFileSignedUrl(id: number): Promise<FileUploadResponse> {
  return apiRequest<FileUploadResponse>(`/files/${id}`);
}

export function deleteFile(id: number): Promise<unknown> {
  return apiRequest(`/files/${id}`, { method: 'DELETE' });
}
