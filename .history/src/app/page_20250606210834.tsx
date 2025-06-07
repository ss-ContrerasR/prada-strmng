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
        <section className="relative z-10 py-16 sm:py-24 bg-gradient-to-br from-white to-gray-50 dark:from-gray-950 dark:to-gray-900 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-red-500 text-transparent bg-clip-text">
              Contacta directamente conmigo
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto mb-10 text-lg">
              Si tienes dudas, quieres colaborar o necesitas soporte, aquí tienes mis datos personales.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
              <div className="flex-shrink-0">
                <Image
                  src="/tu-foto.jpg" // <-- Reemplaza con la ruta a tu foto
                  alt="Foto de Tomas Herrera"
                  width={160}
                  height={160}
                  className="rounded-full border-4 border-blue-500 shadow-lg object-cover w-40 h-40"
                />
              </div>

              <div className="text-left">
                <h3 className="text-2xl font-semibold text-gray-800 dark:text-white mb-2">Tomas Herrera</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-4">Creador y Administrador</p>
                <div className="flex flex-col gap-3">
                  <a
                    href="https://wa.me/573005090748"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 32 32"><path d="M16 .396C7.156.396.014 7.517.014 16.396c0 2.875.75 5.688 2.125 8.188L.1 31.604l7.25-2.031c2.406 1.313 5.094 2 8.063 2 8.844 0 15.988-7.125 15.988-16.011 0-8.875-7.144-16.011-15.988-16.011zm0 29.25c-2.688 0-5.25-.688-7.5-2L5.25 29.021l1.375-5.031c-1.812-2.625-2.75-5.563-2.75-8.25 0-7.281 5.938-13.188 13.125-13.188s13.125 5.906 13.125 13.188c0 7.281-5.938 13.188-13.125 13.188z" /><path d="M24.75 19.479c-.313-.156-1.875-.938-2.156-1.063-.281-.125-.5-.187-.719.125s-.844 1.062-1.031 1.281c-.187.219-.375.25-.688.125s-1.375-.5-2.625-1.594c-.969-.875-1.625-1.938-1.813-2.281-.187-.344 0-.531.125-.656.125-.125.281-.313.406-.469.125-.156.188-.281.281-.469.094-.188.031-.375-.031-.531s-.719-1.719-.969-2.344c-.25-.625-.5-.531-.719-.531-.188 0-.406-.031-.625-.031-.219 0-.563.094-.844.438s-1.094 1.063-1.094 2.594c0 1.531 1.125 3.031 1.281 3.25.156.219 2.188 3.375 5.344 4.719 3.156 1.344 3.156.906 3.719.875.563-.031 1.875-.75 2.125-1.469.25-.719.25-1.344.188-1.469-.063-.125-.281-.188-.594-.344z" /></svg>
                    +57 300 5090748
                  </a>

                  <a
                    href="https://t.me/Not_Prada"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-500 hover:underline"
                  >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9.865 15.489l-.377 5.33c.541 0 .774-.231 1.056-.509l2.534-2.417 5.254 3.844c.963.532 1.648.255 1.896-.896l3.437-16.161c.35-1.616-.62-2.25-1.619-1.861L1.34 10.412c-1.566.61-1.544 1.48-.267 1.88l5.643 1.762 13.1-8.242c.617-.413 1.183-.184.72.23z" /></svg>
                    @Not_Prada
                  </a>
                </div>
              </div>
            </div>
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


