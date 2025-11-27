import { getRequestConfig } from 'next-intl/server';
import en from '@/messages/en.json';
import fa from '@/messages/fa.json';
import { locales, defaultLocale, type Locale } from './config';

const messages: Record<Locale, typeof en> = {
  en,
  fa,
};

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  const locale: Locale =
    requested && locales.includes(requested as Locale)
      ? (requested as Locale)
      : defaultLocale;

  return {
    locale,
    messages: messages[locale],
  };
});
