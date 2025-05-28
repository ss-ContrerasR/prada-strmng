'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, buttonVariants } from '@/components/ui/button';
import { Check, X, ArrowRight, Mail, Instagram, Facebook, Twitter } from 'lucide-react';
import MaxWidthWrapper from '@/components/MaxWidthWrapper';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import { RegisterLink, LoginLink } from "@kinde-oss/kinde-auth-nextjs/components";

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      <Navbar />
      {/* HERO */}
      <MaxWidthWrapper className='relative py-32 px-4 overflow-hidden flex flex-col items-center justify-center text-center'>
        <LoginLink>Sign in</LoginLink>
        <RegisterLink>Sign up</RegisterLink>
        <div className='mx-auto mb-4 flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-gray-200 bg-white px-7 py-2 shadow-md backdrop-blur transition-all hover:border-gray-300 hover:bg-white/50'>
          <p className='text-sm font-semibold text-gray-700'>
            Netflix y Disney
          </p>
        </div>
        <h1 className='max-w-4xl text-5xl font-bold md:text-6xl lg:text-7xl'>
          Adquiere Cuentas de <span className='text-red-600'>Netflix</span> & <span className='text-blue-600'>Disney</span> al Mejor Precio.
        </h1>
        <p className='mt-5 max-w-prose text-gray-400 sm:text-lg'>
          Sitio web para adquirir cuentas de entretenimiento como Netflix,
          Disney, Amazon, HBO y mucho más.
        </p>
        <Link
          className={buttonVariants({ size: 'lg', className: 'mt-5' })}
          href='/dashboard'
          target='_blank'
        >
          Empecemos <ArrowRight className='ml-2 h-5 w-5' />
        </Link>
      </MaxWidthWrapper>

      {/* PLANES Y PRECIOS */}
      <section id='pricing' className="px-4 py-20 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Planes y Precios</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Elige el plan que se ajuste a tus necesidades.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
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
            <motion.div whileHover={{ y: -5 }} key={plan.title}>
              <div className={`border rounded-xl p-6 flex flex-col h-full transition-colors ${plan.variant}`}>
                <h3 className="text-2xl font-bold mb-4">{plan.title}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-500 dark:text-gray-400">/mes</span>
                </div>
                <ul className="flex-1 space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li key={f.label} className="flex items-center gap-2">
                      {f.ok ? (
                        <Check className="h-5 w-5 text-green-500" />
                      ) : (
                        <X className="h-5 w-5 text-red-500" />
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
      <section id="contacto" className="px-4 py-20 bg-gray-100 dark:bg-gray-900">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">¿Tienes preguntas?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-8">
            Escríbeme directamente y te ayudaré lo antes posible.
          </p>
          <form className="space-y-6">
            <input type="text" placeholder="Tu nombre" className="w-full px-4 py-3 rounded-md border bg-white dark:bg-gray-800 dark:border-gray-700" />
            <input type="email" placeholder="Tu correo" className="w-full px-4 py-3 rounded-md border bg-white dark:bg-gray-800 dark:border-gray-700" />
            <textarea placeholder="Tu mensaje" className="w-full px-4 py-3 rounded-md border bg-white dark:bg-gray-800 dark:border-gray-700" rows={4}></textarea>
            <Button className="w-full">Enviar</Button>
          </form>
        </div>
      </section>

      {/* REDES SOCIALES */}
      <section className="py-10 bg-white dark:bg-gray-950 text-center">
        <h3 className="text-xl font-semibold mb-4">Sígueme en redes sociales</h3>
        <div className="flex justify-center space-x-6 text-gray-600 dark:text-gray-300">
          <Link href="mailto:tuemail@correo.com" target="_blank"><Mail className="h-6 w-6 hover:text-red-500" /></Link>
          <Link href="https://instagram.com/tucuenta" target="_blank"><Instagram className="h-6 w-6 hover:text-pink-500" /></Link>
          <Link href="https://facebook.com/tucuenta" target="_blank"><Facebook className="h-6 w-6 hover:text-blue-600" /></Link>
          <Link href="https://twitter.com/tucuenta" target="_blank"><Twitter className="h-6 w-6 hover:text-sky-400" /></Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-sm text-gray-500 dark:text-gray-400 border-t dark:border-gray-800">
        © {new Date().getFullYear()} Marca. Todos los derechos reservados.
      </footer>
    </div>
  );
}
