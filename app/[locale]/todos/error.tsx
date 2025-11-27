'use client';

import { useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/atoms/button';
import { Typography } from '@/components/ui/molecules/Typography';

interface Props {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function TodosError({ error, reset }: Props) {
  const T = useTranslations();

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <Typography variant="h2">{T('ERROR_PAGE.TODOS_TITLE')}</Typography>
      <Button onClick={reset}>{T('COMMON.TRY_AGAIN')}</Button>
    </div>
  );
}
