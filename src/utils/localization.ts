import { RTL_LOCALES } from '@/constants/locales';
import { locales, type Locale } from '@/i18n/config';

export function isValidLocale(locale: string): locale is Locale {
  return locales.includes(locale as Locale);
}

export function isRtlLocale(locale: string): boolean {
  return RTL_LOCALES.includes(locale);
}

