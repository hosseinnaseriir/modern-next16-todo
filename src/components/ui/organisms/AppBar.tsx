'use client';

import { useState } from 'react';
import { Menu, X, CheckSquare } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from '@/components/ui/atoms/button';
import { Separator } from '@/components/ui/atoms/separator';
import { LanguageToggle } from '@/components/ui/molecules/LanguageToggle';
import { ThemeToggle } from '@/components/ui/molecules/ThemeToggle';
import { ROUTES } from '@/constants/routes';
import { Link, usePathname } from '@/i18n/routing';
import { cn } from '@/utils/styles';

interface NavLink {
  href: string;
  labelKey: string;
}

const NAV_LINKS: NavLink[] = [
  { href: ROUTES.HOME, labelKey: 'HOME' },
  { href: ROUTES.TODOS, labelKey: 'TODOS' },
];

export function AppBar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const T_NAV = useTranslations('NAV');

  const toggleMenu = () => setIsOpen((prev) => !prev);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href={ROUTES.HOME} className="flex items-center gap-2 font-semibold">
          <CheckSquare className="h-5 w-5 text-primary" />
          <span className="hidden sm:inline-block">Todo App</span>
        </Link>

        <nav className="hidden md:flex md:items-center md:gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                pathname === link.href
                  ? 'text-primary'
                  : 'text-muted-foreground'
              )}
            >
              {T_NAV(link.labelKey)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={toggleMenu}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="border-t md:hidden">
          <nav className="container mx-auto flex flex-col gap-2 px-4 py-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  pathname === link.href
                    ? 'bg-primary/10 text-primary'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                {T_NAV(link.labelKey)}
              </Link>
            ))}
          </nav>
          <Separator />
        </div>
      )}
    </header>
  );
}
