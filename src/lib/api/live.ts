import { apiRequest } from './client';

export interface LiveTicket {
  ticket: string;
  expiresInSeconds: number;
}

/** Exchanges the signed-in access token for a short-lived live socket ticket. */
export function requestLiveTicket(): Promise<LiveTicket> {
  return apiRequest<LiveTicket>('/auth/live-ticket', { method: 'POST' });
}
