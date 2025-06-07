'use client';

import Link from 'next/link';
import MaxWidthWrapper from './MaxWidthWrapper';
import { buttonVariants } from './ui/button';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react'

export default function PricingNavbar() {
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false)


    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) return null
    return (
        <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/75 dark:bg-gray-900/75 border-b border-gray-200 dark:border-gray-700">
            <MaxWidthWrapper>
                <div className="flex h-14 items-center justify-between">
                    <Link href="/">
                        <span className="font-semibold text-gray-900 dark:text-gray-100">
                            
                        </span>
                    </Link>

                    <div className="flex items-center space-x-4">
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="inline-flex items-center"
                        >
                            {theme === 'dark' ? (
                                <Moon className="h-5 w-5 text-gray-300" />
                            ) : (
                                <Sun className="h-5 w-5 text-yellow-400" />
                            )}
                        </button>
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