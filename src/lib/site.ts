export const SITE_NAME = 'v2data';
export const SITE_DESCRIPTION =
  'Upload a recording or record live, and v2data turns your words into structured notes you can read and search.';
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? 'http://localhost:8080/api';
export const BACKEND_REPO_URL = 'https://github.com/rohitvpatil0810/v2data';

export const MARKETING_NAV = [
  { label: 'Features', href: '/features' },
  { label: 'Pricing', href: '/pricing' },
] as const;
