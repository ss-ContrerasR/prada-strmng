'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import MaxWidthWrapper from './MaxWidthWrapper';
import { buttonVariants } from './ui/button';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { LoginLink, RegisterLink } from "@kinde-oss/kinde-auth-nextjs/components";
import { useKindeAuth } from "@kinde-oss/kinde-auth-nextjs";

export default function Navbar() {
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = mounted
    ? theme === 'system'
      ? systemTheme
      : theme
    : 'light';

  const toggleTheme = () => {
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  const { isAuthenticated, user } = useKindeAuth();


  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/75 dark:bg-gray-900/75 border-b border-gray-200 dark:border-gray-700">
      <MaxWidthWrapper>
        <div className="flex h-14 items-center justify-between">
          <Link href="/">
            <span className="font-semibold text-gray-900 dark:text-gray-100">Tomas</span>
          </Link>

          <div className="flex items-center space-x-4">
            <Link
              href="#pricing"
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              Planes
            </Link>
            <LoginLink>
              <button className={buttonVariants({ variant: 'ghost', size: 'sm' })}>Iniciar Sesión</button>
            </LoginLink>
            <RegisterLink>
              <button className={buttonVariants({ variant: 'ghost', size: 'sm' })}>Registrarse</button>
            </RegisterLink>
            <button
              aria-label="Cambiar tema"
              onClick={toggleTheme}
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              {currentTheme === 'dark' ? (
                <Sun className="h-5 w-5 text-yellow-400" />
              ) : (
                <Moon className="h-5 w-5 text-gray-600" />
              )}
            </button>
          </div>
        </div>
      </MaxWidthWrapper>
    </nav>
  );
}