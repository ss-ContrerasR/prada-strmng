'use client';

import React from 'react';
import Link from 'next/link';
import MaxWidthWrapper from './MaxWidthWrapper';
import { buttonVariants } from './ui/button';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/75 border-b border-gray-200">
      <MaxWidthWrapper>
        <div className="flex h-14 items-center justify-between">
          <Link href="/">
            <span className="font-semibold text-gray-900">Tomas</span>
          </Link>

          <div className="flex items-center space-x-4">
            <Link
              href="#pricing"
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              Planes
            </Link>
            <Link
              href="/auth/login"
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
            >
              Iniciar Sesión
            </Link>
          </div>
        </div>
      </MaxWidthWrapper>
    </nav>
  );
}