'use client';

import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/atoms/button';
import { Typography } from '@/components/ui/molecules/Typography';
import { ROUTES } from '@/constants/routes';
import { Link } from '@/i18n/routing';

export default function NotFound() {
  const T = useTranslations();

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center gap-4 p-8">
      <Typography variant="h2">{T('NOT_FOUND_PAGE.TITLE')}</Typography>
      <Typography variant="muted">{T('NOT_FOUND_PAGE.DESCRIPTION')}</Typography>
      <Button asChild>
        <Link href={ROUTES.HOME}>{T('COMMON.GO_HOME')}</Link>
      </Button>
    </div>
  );
}

