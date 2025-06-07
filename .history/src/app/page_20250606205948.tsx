'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, buttonVariants } from '@/components/ui/button';
import { Check, X, ArrowRight, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import MaxWidthWrapper from '@/components/MaxWidthWrapper';
import Image from 'next/image';
import { ThemeProvider } from 'next-themes';
import PricingNavbar from '@/components/PricingNavbar';

export default function PricingPage() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light">
      <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <PricingNavbar />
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
          {/* <Link
            className={buttonVariants({ size: 'lg', className: 'mt-6' })}
            href='/dashboard'
            target='_blank'
          >
            Empecemos <ArrowRight className='ml-2 h-5 w-5' />
          </Link> */}
        </MaxWidthWrapper>

        {/* VISTA PREVIA DEL PANEL */}
        <section
          id="preview"
          className="relative overflow-hidden px-6 py-20 sm:py-24 bg-gradient-to-br from-gray-100 to-white dark:from-gray-900 dark:to-gray-950"
        >
          {/* Fondo decorativo degradado sutil */}
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 left-1/2 w-[600px] h-[600px] -translate-x-1/2 bg-gradient-to-tr from-blue-500 via-transparent to-red-500 opacity-10 blur-3xl rounded-full" />
          </div>

          <div className="relative z-10 max-w-6xl mx-auto text-center mb-16">
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              viewport={{ once: true }}
              className="text-5xl sm:text-6xl font-bold tracking-tight bg-gradient-to-r from-blue-600 via-indigo-500 to-red-500 text-transparent bg-clip-text"
            >
              ¿Quieres trabajar con nosotros?
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              viewport={{ once: true }}
              className="mt-6 text-lg sm:text-xl text-gray-700 dark:text-gray-400 max-w-2xl mx-auto"
            >
              Así lucirá tu espacio de usuario cuando adquieras nuestro panel para administrar cuentas.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative z-10 max-w-6xl mx-auto overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 shadow-xl"
          >
            <Image
              src="/dashboard1.png"
              alt="Preview"
              width={1364}
              height={866}
              className="rounded-xl"
            />
          </motion.div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="px-4 py-20 bg-white dark:bg-gray-950">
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
    </ThemeProvider>
  );
}


