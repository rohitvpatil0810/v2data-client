/** Types mirroring the Spring Boot DTOs and response envelope in ../v2data. */

export interface ApiEnvelope<T> {
  message: string;
  data?: T;
  error?: unknown;
  timestamp?: string;
}

export type FieldErrors = Record<string, string>;

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegistrationRequest {
  name: string;
  email: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface CurrentUser {
  id: number;
  name: string;
  email: string;
  isEmailVerified: boolean;
  createdAt: string;
}

export interface FileUploadResponse {
  id: number;
  originalFilename: string;
  storageKey: string;
  signedURL: string | null;
}

export type NotesStatus = 'IN_QUEUE' | 'PROCESSING' | 'COMPLETED' | 'FAILED';

export interface NotesRequest {
  fileId: number;
  notes?: string;
}

export interface NotesRequestResponse {
  fileId: number;
  id: number;
  notesStatus: NotesStatus;
  createdAt: string;
  updatedAt: string;
}

export interface NoteWithFile {
  id: number;
  title: string | null;
  detectedLanguage: string | null;
  notes: string | null;
  transcription: string | null;
  generatedNotes: string | null;
  notesStatus: NotesStatus;
  createdAt: string;
  fileId: number;
  originalFilename: string;
}

/** Spring Data Page shape returned raw (without envelope) by GET /notes. */
export interface SpringPage<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  empty: boolean;
}
