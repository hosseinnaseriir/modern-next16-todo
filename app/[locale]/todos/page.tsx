import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { TodosContent } from '@/features/todos';
import type { LocaleParams } from '@/types/common.types';

export async function generateMetadata({ params }: LocaleParams): Promise<Metadata> {
  const { locale } = await params;
  const T_TODOS = await getTranslations({ locale, namespace: 'TODOS' });

  return {
    title: T_TODOS('TITLE'),
    description: T_TODOS('DESCRIPTION'),
  };
}

export default async function TodosPage({ params }: LocaleParams) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="container mx-auto max-w-2xl px-4 py-8">
      <TodosContent />
    </main>
  );
}
