import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { ToastContainer } from '@/components/ui/containers/ToastContainer';
import { AppBar } from '@/components/ui/organisms/AppBar';
import { routing } from '@/i18n/routing';
import { ThemeProvider } from '@/providers/ThemeProvider';
import type { LocaleLayoutProps } from '@/types/common.types';
import { isValidLocale, isRtlLocale } from '@/utils/localization';

export const metadata: Metadata = {
  title: {
    default: 'Todo App',
    template: '%s | Todo App',
  },
  description: 'Manage your tasks efficiently',
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const messages = await getMessages();
  const dir = isRtlLocale(locale) ? 'rtl' : 'ltr';

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang="${locale}";document.documentElement.dir="${dir}";`,
        }}
      />
      <NextIntlClientProvider messages={messages}>
        <ThemeProvider>
          <AppBar />
          <main>{children}</main>
        </ThemeProvider>
      </NextIntlClientProvider>
      <ToastContainer />
    </>
  );
}
