import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@/constants/locales';

export const locales = SUPPORTED_LOCALES;
export const defaultLocale = DEFAULT_LOCALE;

export type Locale = (typeof locales)[number];