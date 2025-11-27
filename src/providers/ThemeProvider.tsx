'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import type { ChildrenProps } from '@/types/common.types';

export function ThemeProvider({ children }: ChildrenProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}

