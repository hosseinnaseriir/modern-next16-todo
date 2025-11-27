import type { ReactNode } from 'react';

export interface ChildrenProps {
  children: ReactNode;
}

export interface LocaleParams {
  params: Promise<{ locale: string }>;
}

export interface LocaleLayoutProps extends ChildrenProps, LocaleParams {}

