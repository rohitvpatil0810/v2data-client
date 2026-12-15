import { apiRequest, rawRequest } from './client';
import type { NoteWithFile, NotesRequestResponse, SpringPage } from './types';

export function createNotesRequest(fileId: number, notes?: string): Promise<NotesRequestResponse> {
  return apiRequest<NotesRequestResponse>('/notes', {
    method: 'POST',
    body: JSON.stringify({ fileId, notes: notes?.trim() ? notes.trim() : undefined }),
  });
}

export function getNotesPage(page: number, size = 10): Promise<SpringPage<NoteWithFile>> {
  return rawRequest<SpringPage<NoteWithFile>>(`/notes?page=${page}&size=${size}`);
}

export function getNote(id: number): Promise<NoteWithFile> {
  return apiRequest<NoteWithFile>(`/notes/${id}`);
}

export function retryNote(id: number): Promise<NotesRequestResponse> {
  return apiRequest<NotesRequestResponse>(`/notes/${id}/retry`, { method: 'POST' });
}

export function deleteNote(id: number): Promise<unknown> {
  return apiRequest(`/notes/${id}`, { method: 'DELETE' });
}
