'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button, buttonVariants } from '@/components/ui/button';
import { Check, X, ArrowRight } from 'lucide-react';
import MaxWidthWrapper from '@/components/MaxWidthWrapper';
import Image from 'next/image';

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100">
      {/* Hero */}
      <MaxWidthWrapper className='relative py-32 px-4 overflow-hidden flex flex-col items-center justify-center text-center'>
        <div className='mx-auto mb-4 flex max-w-fit items-center justify-center space-x-2 overflow-hidden rounded-full border border-gray-200 bg-white px-7 py-2 shadow-md backdrop-blur transition-all hover:border-gray-300 hover:bg-white/50'>
          <p className='text-sm font-semibold text-gray-700'>
            Netflix y Disney
          </p>
        </div>
        <h1 className='max-w-4xl text-5xl font-bold md:text-6xl lg:text-7xl'>
          Adquiere Cuentas de {' '}
          <span className='text-red-600'>Netflix</span>{' '}
          & {' '}
          <span className='text-blue-600'>Disney</span>{' '}
          al Mejor Precio.
        </h1>
        <p className='mt-5 max-w-prose text-gray-400 sm:text-lg'>
          My Friendly PDF te permite tener conversaciones con cualquier documento PDF,
          Simplemente sube tu archivo y empieza a hacer preguntas.
        </p>

        <Link
          className={buttonVariants({
            size: 'lg',
            className: 'mt-5',
          })}
          href='/dashboard'
          target='_blank'>
          Empecemos <ArrowRight className='ml-2 h-5 w-5' />
        </Link>
      </MaxWidthWrapper>

      {/* Pricing Cards */}
      <section className="px-4 max-w-7xl mx-auto grid md:grid-cols-3 gap-8 py-16">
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
            <div className={
              `border rounded-xl p-6 flex flex-col h-full transition-colors ${plan.variant}`
            }>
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
      </section>

      {/* Ejemplo de preview */}
      <div className="px-4 max-w-6xl mx-auto mb-16">
        <Image
          src="/dashboard1.png"
          alt="Preview"
          width={1364}
          height={866}
          className="rounded-md shadow-lg"
        />
      </div>
    </div>
      )
}