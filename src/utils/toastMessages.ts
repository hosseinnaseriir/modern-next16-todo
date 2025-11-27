import toast from 'react-hot-toast';
import { LOCALE_EN, LOCALE_FA, DEFAULT_LOCALE } from '@/constants/locales';
import type { Locale } from '@/i18n/config';
import { isClient } from './environment';

const ERROR_MESSAGES = {
  [LOCALE_EN]: {
    ACCESS_DENIED: 'Access denied',
    SERVER_ERROR: 'Server error. Please try again later',
    NETWORK_ERROR: 'Network error. Check your connection',
  },
  [LOCALE_FA]: {
    ACCESS_DENIED: 'دسترسی رد شد',
    SERVER_ERROR: 'خطای سرور. لطفا بعدا تلاش کنید',
    NETWORK_ERROR: 'خطای شبکه. اتصال خود را بررسی کنید',
  },
} as const;

type ErrorKey = keyof (typeof ERROR_MESSAGES)[typeof LOCALE_EN];

function getLocale(): Locale {
  if (!isClient) return DEFAULT_LOCALE;
  const match = document.cookie.match(/NEXT_LOCALE=([^;]+)/);
  return (match?.[1] as Locale) || DEFAULT_LOCALE;
}

export const showErrorToast = (key: ErrorKey) => {
  if (!isClient) return;
  const locale = getLocale();
  toast.error(ERROR_MESSAGES[locale][key]);
};

export const showSuccessToast = (message: string) => {
  if (!isClient) return;
  toast.success(message);
};

