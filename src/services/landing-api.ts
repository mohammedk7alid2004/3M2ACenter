import axios from 'axios';
import type {
  AboutUsDto,
  ActiveBannerDto,
  CenterSettingsDto,
  ContactUsPayload,
  FaqDto,
  LandingOverviewData,
  LegalContentDto,
  LocalizedText,
  Language,
  SocialSettingsDto,
  TeamMemberDto,
} from '@/types/landing';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') || 'https://educenter2.runasp.net/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 12000,
});

interface ApiEnvelope<T> {
  isSuccess?: boolean;
  data?: T;
  message?: string;
}

interface Paginated<T> {
  items?: T[];
}

async function safeGet<T>(url: string, signal?: AbortSignal): Promise<T | null> {
  try {
    const { data } = await api.get<ApiEnvelope<T>>(url, { signal });
    return data?.data ?? null;
  } catch {
    return null;
  }
}

async function fetchWebsiteTeam(signal?: AbortSignal): Promise<TeamMemberDto[]> {
  const websitePage = await safeGet<Paginated<TeamMemberDto>>(
    '/v1/OurTeams/website/GetAll?PageNumber=1&PageSize=12&IsActive=true',
    signal,
  );
  if (websitePage?.items) return websitePage.items;

  const fallbackPage = await safeGet<Paginated<TeamMemberDto>>(
    '/v1/OurTeams/GetAll?PageNumber=1&PageSize=12&IsActive=true',
    signal,
  );
  return fallbackPage?.items ?? [];
}

export function pickLocalized(text: LocalizedText | null | undefined, lang: Language): string {
  if (!text) return '';
  return lang === 'ar' ? text.ar || text.en || '' : text.en || text.ar || '';
}

export async function fetchLandingOverview(signal?: AbortSignal): Promise<LandingOverviewData> {
  const [settings, social, about, faqPage, banners, team] = await Promise.all([
    safeGet<CenterSettingsDto>('/v1/CenterSettings/website', signal),
    safeGet<SocialSettingsDto>('/v1/SocialMediaLinks/website', signal),
    safeGet<AboutUsDto>('/v1/AboutUs/website', signal),
    safeGet<Paginated<FaqDto>>('/v1/FAQ/website/GetAll?PageNumber=1&PageSize=12', signal),
    safeGet<ActiveBannerDto[]>('/v1/Banners/Active', signal),
    fetchWebsiteTeam(signal),
  ]);

  return {
    settings,
    social,
    about,
    faqs: faqPage?.items ?? [],
    banners: Array.isArray(banners) ? banners : [],
    team,
  };
}

export type LegalTopic = 'privacy-policy' | 'terms' | 'refund-policy' | 'help' | 'account-deletion';

export async function fetchLegalContent(
  topic: LegalTopic,
  signal?: AbortSignal,
): Promise<LegalContentDto | null> {
  const endpointMap: Record<Exclude<LegalTopic, 'account-deletion'>, string> = {
    'privacy-policy': '/v1/PrivacyPolicy/website',
    terms: '/v1/TermsAndConditions/website',
    'refund-policy': '/v1/CancellationRefundPolicy/website',
    help: '/v1/Help/website',
  };

  if (topic === 'account-deletion') {
    return null;
  }

  return safeGet<LegalContentDto>(endpointMap[topic], signal);
}

export async function submitContactUs(payload: ContactUsPayload): Promise<string> {
  const { data } = await api.post<ApiEnvelope<string>>('/v1/ContactUs/Create', payload);
  if (data && data.isSuccess === false) {
    throw new Error(data.message || 'Unable to send message right now.');
  }
  return data?.message || '';
}
