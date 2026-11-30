export type Language = 'en' | 'ar';

export interface LocalizedText {
  ar: string | null;
  en: string | null;
}

export interface CenterLocation {
  location: string | null;
  lat: number | null;
  long: number | null;
}

export interface CenterSettingsDto {
  centerNameAr: string | null;
  centerNameEn: string | null;
  workingHoursAr: string | null;
  workingHoursEn: string | null;
  mainPhoneNumber: string | null;
  othersPhoneNumbers: string[];
  locations: CenterLocation[];
  navbarLogoUrl: string | null;
  footerLogoUrl: string | null;
}

export interface SocialLinkDto {
  platformName: string;
  url: string;
}

export interface SocialSettingsDto {
  links: SocialLinkDto[];
  mainPhoneNumber: string | null;
  othersPhoneNumbers: string[];
  locations: CenterLocation[];
}

export interface AboutUsDto {
  title: LocalizedText | null;
  description: LocalizedText | null;
  image: string | null;
  video: string | null;
  externalLinkYoutube: string | null;
}

export interface LegalContentDto {
  id: string;
  description: LocalizedText | null;
  updatedAt: string | null;
}

export interface FaqDto {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
  isActive: boolean;
}

export interface ActiveBannerDto {
  id: string;
  redirectLink: string | null;
  startDate: string;
  endDate: string;
  fileUrl: string;
  fileName: string;
  contentType: string;
  fileType: number | string;
}

export interface TeamMemberDto {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  careerField: LocalizedText | null;
  socialMediaLinks?: SocialLinkDto[];
}

export interface ContactUsPayload {
  name: string;
  email: string;
  phoneCountryCode: string;
  phoneNumber: string;
  subject?: string;
  message: string;
}

export interface LandingOverviewData {
  settings: CenterSettingsDto | null;
  social: SocialSettingsDto | null;
  about: AboutUsDto | null;
  faqs: FaqDto[];
  banners: ActiveBannerDto[];
  team: TeamMemberDto[];
}
