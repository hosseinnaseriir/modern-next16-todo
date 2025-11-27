import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Button } from '@/components/ui/atoms/button';
import { Typography } from '@/components/ui/molecules/Typography';
import { ROUTES } from '@/constants/routes';
import { Link } from '@/i18n/routing';
import type { LocaleParams } from '@/types/common.types';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const T_TODOS = await getTranslations({ locale, namespace: 'TODOS' });

  return {
    title: T_TODOS('TITLE'),
    description: T_TODOS('DESCRIPTION'),
  };
}

export default async function HomePage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  const T_TODOS = await getTranslations('TODOS');

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-6 p-8">
      <Typography variant="h1">{T_TODOS('TITLE')}</Typography>
      <Typography variant="lead">{T_TODOS('DESCRIPTION')}</Typography>
      <Button asChild size="lg">
        <Link href={ROUTES.TODOS}>{T_TODOS('TITLE')}</Link>
      </Button>
    </div>
  );
}
