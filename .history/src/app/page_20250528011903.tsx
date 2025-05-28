'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, buttonVariants } from '@/components/ui/button';
import { Check, X, ArrowRight, Mail, Instagram, Facebook, Twitter, Sun, Moon } from 'lucide-react';
import MaxWidthWrapper from '@/components/MaxWidthWrapper';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import { ThemeProvider, useTheme } from 'next-themes';

function PricingThemeWrapper() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <PricingPageContent />
    </ThemeProvider>
  );
}

function PricingPageContent() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Navbar específico para Pricing con tema oscuro */}
      <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-white/75 dark:bg-gray-900/75 border-b border-gray-200 dark:border-gray-700">
        <MaxWidthWrapper>
          <div className="flex h-14 items-center justify-between">
            <Link href="/">
              <span className="font-semibold text-gray-900 dark:text-gray-100">Tomas</span>
            </Link>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              >
                {theme === 'dark' ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-600" />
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
      {/* HERO */}
      <MaxWidthWrapper className='relative py-20 px-4 sm:py-28 flex flex-col items-center justify-center text-center'>
        <div className='mx-auto mb-4 flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-gray-200 bg-white px-5 py-1.5 shadow-md backdrop-blur transition-all hover:border-gray-300 hover:bg-white/50'>
          <p className='text-xs sm:text-sm font-semibold text-gray-700'>
            Netflix y Disney
          </p>
        </div>
        <h1 className='max-w-4xl text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight'>
          Adquiere Cuentas de <span className='text-red-600'>Netflix</span> & <span className='text-blue-600'>Disney</span> al Mejor Precio.
        </h1>
        <p className='mt-4 max-w-prose text-gray-400 text-sm sm:text-base md:text-lg'>
          Sitio web para adquirir cuentas de entretenimiento como Netflix,
          Disney, Amazon, HBO y mucho más.
        </p>
        <Link
          className={buttonVariants({ size: 'lg', className: 'mt-6' })}
          href='/dashboard'
          target='_blank'
        >
          Empecemos <ArrowRight className='ml-2 h-5 w-5' />
        </Link>
      </MaxWidthWrapper>

      {/* PLANES Y PRECIOS */}
      <section id='pricing' className="px-4 py-16 sm:py-20 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto text-center mb-12 sm:mb-16 px-2">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">Planes y Precios</h2>
          <p className="text-gray-600 dark:text-gray-400 text-base sm:text-lg">
            Elige el plan que se ajuste a tus necesidades.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto px-2">
          {[
            {
              title: 'Starter',
              price: '$49',
              features: [
                { ok: true, label: '50 perfiles' },
                { ok: true, label: 'Soporte básico' },
                { ok: false, label: 'Panel avanzado' },
              ],
              variant: 'border-gray-800 bg-gray-100 dark:bg-gray-900 dark:border-gray-700',
              btn: { text: 'Seleccionar', className: 'w-full' },
            },
            {
              title: 'Professional',
              price: '$129',
              features: [
                { ok: true, label: '200 perfiles' },
                { ok: true, label: 'Soporte prioritario' },
                { ok: true, label: 'Analíticas avanzadas' },
              ],
              variant: 'border-purple-800 bg-purple-100 dark:bg-gradient-to-b dark:from-purple-900 dark:to-gray-900 dark:border-purple-800/50',
              btn: { text: 'Comenzar ahora', className: 'w-full text-white bg-purple-600 hover:bg-purple-500 dark:bg-purple-600' },
            },
            {
              title: 'Enterprise',
              price: '$299',
              features: [
                { ok: true, label: 'Perfiles ilimitados' },
                { ok: true, label: 'Soporte 24/7' },
                { ok: true, label: 'Gestión empresarial' },
              ],
              variant: 'border-gray-800 bg-gray-100 dark:bg-gray-900 dark:border-gray-700',
              btn: { text: 'Contactar ventas', className: 'w-full' },
            },
          ].map((plan) => (
            <motion.div whileHover={{ y: -5 }} key={plan.title} className="flex">
              <div className={`border rounded-xl p-6 flex flex-col h-full transition-colors w-full ${plan.variant}`}>
                <h3 className="text-xl sm:text-2xl font-bold mb-3">{plan.title}</h3>
                <div className="flex items-baseline gap-2 mb-5">
                  <span className="text-3xl sm:text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">/mes</span>
                </div>
                <ul className="flex-1 space-y-2 sm:space-y-3 mb-5 text-sm sm:text-base">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2">
                      {f.ok ? (
                        <Check className="h-4 w-4 sm:h-5 sm:w-5 text-green-500" />
                      ) : (
                        <X className="h-4 w-4 sm:h-5 sm:w-5 text-red-500" />
                      )}
                      <span>{f.label}</span>
                    </li>
                  ))}
                </ul>
                <button className={buttonVariants({ className: plan.btn.className })}>
                  {plan.btn.text}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* VISTA PREVIA DEL PANEL */}
      <section id="preview" className="px-4 py-20 bg-white dark:bg-gray-950">
        <div className="max-w-6xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">¿Quieres trabajar con nosotros?</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Así lucirá tu espacio de usuario cuando adquieras nuestro panel para administrar cuentas.
          </p>
        </div>
        <div className="max-w-6xl mx-auto">
          <Image
            src="/dashboard1.png"
            alt="Preview"
            width={1364}
            height={866}
            className="rounded-md shadow-lg"
          />
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="px-4 py-16 sm:py-20 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto text-center px-2">
          <h2 className="text-3xl sm:text-4xl font-bold mb-5">¿Tienes preguntas?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6 text-base sm:text-lg">
            Escríbeme directamente y te ayudaré lo antes posible.
          </p>
          <form className="space-y-5 sm:space-y-6">
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full px-4 py-3 rounded-md border bg-white dark:bg-gray-800 dark:border-gray-700 text-sm sm:text-base"
            />
            <input
              type="email"
              placeholder="Tu correo"
              className="w-full px-4 py-3 rounded-md border bg-white dark:bg-gray-800 dark:border-gray-700 text-sm sm:text-base"
            />
            <textarea
              placeholder="Tu mensaje"
              className="w-full px-4 py-3 rounded-md border bg-white dark:bg-gray-800 dark:border-gray-700 text-sm sm:text-base"
              rows={4}
            />
            <Button className="w-full text-base sm:text-lg">Enviar</Button>
          </form>
        </div>
      </section>

      {/* REDES SOCIALES */}
      <section className="py-8 sm:py-10 bg-white dark:bg-gray-950 text-center px-2">
        <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Sígueme en redes sociales</h3>
        <div className="flex justify-center space-x-4 sm:space-x-6 text-gray-600 dark:text-gray-300">
          <Link href="mailto:tuemail@correo.com" target="_blank" aria-label="Enviar correo">
            <Mail className="h-5 w-5 sm:h-6 sm:w-6 hover:text-red-500 transition-colors" />
          </Link>
          <Link href="https://instagram.com/tucuenta" target="_blank" aria-label="Instagram">
            <Instagram className="h-5 w-5 sm:h-6 sm:w-6 hover:text-pink-500 transition-colors" />
          </Link>
          <Link href="https://facebook.com/tucuenta" target="_blank" aria-label="Facebook">
            <Facebook className="h-5 w-5 sm:h-6 sm:w-6 hover:text-blue-600 transition-colors" />
          </Link>
          <Link href="https://twitter.com/tucuenta" target="_blank" aria-label="Twitter">
            <Twitter className="h-5 w-5 sm:h-6 sm:w-6 hover:text-sky-400 transition-colors" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-6 sm:py-10 text-center text-xs sm:text-sm text-gray-500 dark:text-gray-400 border-t dark:border-gray-800">
        © {new Date().getFullYear()} Marca. Todos los derechos reservados.
      </footer>
    </div>
  );
}


'use client';

import PricingThemeProvider from '@/components/PricingThemeProvider';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      className="absolute top-4 right-4"
    >
      <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Alternar tema</span>
    </Button>
  );
}