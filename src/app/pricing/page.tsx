"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Shield, 
  CreditCard, 
  Users, 
  Zap,
  Building2,
  Check,
  Loader2
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import PricingCard from '@/components/PricingCard'
import { GlassCard } from '@/components/ui/card'
import { Accordion, AccordionItem } from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

// Pricing data
const pricingPlans = {
  monthly: [
    {
      name: 'Тест-драйв',
      price: 0,
      period: 'навсегда',
      features: [
        '3 SEO-карточки в месяц',
        '10 ответов на отзывы',
        'Базовые шаблоны',
        'Поддержка WB и OZON'
      ],
      variant: 'ghost' as const,
      buttonText: 'Начать бесплатно'
    },
    {
      name: 'Селлер',
      price: 490,
      period: 'мес',
      features: [
        '25 SEO-карточек в месяц',
        '100 ответов на отзывы',
        'История генераций',
        'Приоритетная поддержка',
        'Экспорт в форматы МП'
      ],
      variant: 'solid' as const,
      buttonText: 'Оформить подписку'
    },
    {
      name: 'Масштаб',
      price: 990,
      period: 'мес',
      features: [
        '100 SEO-карточек в месяц',
        'БЕЗЛИМИТ ответов на отзывы',
        'Анализ конкурентов',
        'Расширенная аналитика',
        'API доступ',
        'Персональный менеджер'
      ],
      variant: 'highlighted' as const,
      badge: 'Лучший выбор',
      buttonText: 'Оформить подписку'
    }
  ],
  yearly: [
    {
      name: 'Тест-драйв',
      price: 0,
      period: 'навсегда',
      features: [
        '3 SEO-карточки в месяц',
        '10 ответов на отзывы',
        'Базовые шаблоны',
        'Поддержка WB и OZON'
      ],
      variant: 'ghost' as const,
      buttonText: 'Начать бесплатно'
    },
    {
      name: 'Селлер',
      price: 392,
      originalPrice: 490,
      period: 'мес',
      features: [
        '25 SEO-карточек в месяц',
        '100 ответов на отзывы',
        'История генераций',
        'Приоритетная поддержка',
        'Экспорт в форматы МП'
      ],
      variant: 'solid' as const,
      buttonText: 'Оформить подписку'
    },
    {
      name: 'Масштаб',
      price: 792,
      originalPrice: 990,
      period: 'мес',
      features: [
        '100 SEO-карточек в месяц',
        'БЕЗЛИМИТ ответов на отзывы',
        'Анализ конкурентов',
        'Расширенная аналитика',
        'API доступ',
        'Персональный менеджер'
      ],
      variant: 'highlighted' as const,
      badge: 'Лучший выбор',
      buttonText: 'Оформить подписку'
    }
  ]
}

const faqData = [
  {
    question: 'Как работают лимиты генераций?',
    answer: 'Лимиты обновляются каждый месяц в дату оплаты подписки. Неиспользованные генерации не переносятся на следующий месяц. На тарифе "Масштаб" ответы на отзывы — безлимитные.'
  },
  {
    question: 'Можно ли отменить подписку?',
    answer: 'Да, вы можете отменить подписку в любой момент в личном кабинете. Доступ сохранится до конца оплаченного периода. Мы не удерживаем никаких скрытых комиссий.'
  },
  {
    question: 'Какие способы оплаты поддерживаются?',
    answer: 'Мы принимаем оплату через СБП (Система быстрых платежей), банковские карты РФ (Мир, Visa, Mastercard), а также безналичную оплату для юридических лиц.'
  },
  {
    question: 'Есть ли скидки для команд?',
    answer: 'Да! Тариф "Агентство" создан специально для команд. Также мы предоставляем индивидуальные условия для агентств с большим объёмом работы — напишите нам.'
  }
]

export default function PricingPage() {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'yearly'>('monthly')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [isAgencyLoading, setIsAgencyLoading] = useState(false)

  const currentPlans = pricingPlans[billingPeriod]

  const handleAgencyClick = async () => {
    setIsAgencyLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsAgencyLoading(false)
  }

  return (
    <>
      <Navigation />
      
      <main className="relative pt-32 pb-20" style={{ overflow: 'visible' }}>
        {/* Background effects */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.25, 0.15]
          }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-6" style={{ overflow: 'visible' }}>
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6"
            >
              <Zap className="w-4 h-4 text-indigo-400" />
              <span className="text-sm text-indigo-300">Простые и прозрачные тарифы</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Выберите свой <span className="gradient-text">план</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Начните бесплатно и масштабируйтесь по мере роста бизнеса
            </p>
          </motion.div>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex justify-center mb-12"
          >
            <div className="inline-flex items-center p-1.5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
                  billingPeriod === 'monthly'
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                    : "text-slate-400 hover:text-white"
                )}
              >
                Ежемесячно
              </button>
              <button
                onClick={() => setBillingPeriod('yearly')}
                className={cn(
                  "px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 flex items-center gap-2",
                  billingPeriod === 'yearly'
                    ? "bg-indigo-500 text-white shadow-lg shadow-indigo-500/30"
                    : "text-slate-400 hover:text-white"
                )}
              >
                Ежегодно
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-xs rounded-full">
                  -20%
                </span>
              </button>
            </div>
          </motion.div>

          {/* Pricing Cards Grid - Extra top padding for badge visibility */}
          <div className="grid md:grid-cols-3 gap-6 mb-8 pt-10" style={{ overflow: 'visible' }}>
            {currentPlans.map((plan, index) => (
              <PricingCard
                key={plan.name}
                {...plan}
                index={index}
                isYearly={billingPeriod === 'yearly'}
              />
            ))}
          </div>

          {/* Agency Banner */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mb-20"
          >
            <GlassCard className="p-8 md:p-10 relative overflow-hidden">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-pink-500/10" />
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
              
              <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                    <Building2 className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold text-white">Агентство</h3>
                      <span className="px-3 py-1 bg-purple-500/20 text-purple-300 text-xs font-medium rounded-full">
                        Enterprise
                      </span>
                    </div>
                    <p className="text-slate-400 max-w-md">
                      Полный безлимит для команд. Доступ для нескольких пользователей, 
                      приоритетная поддержка и индивидуальные условия.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center md:items-end gap-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-white">
                      {billingPeriod === 'yearly' ? '1 992' : '2 490'} ₽
                    </span>
                    <span className="text-slate-400">/ мес</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 justify-center md:justify-end">
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400" />
                      <span>Безлимит всего</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-300">
                      <Users className="w-4 h-4 text-emerald-400" />
                      <span>До 10 пользователей</span>
                    </div>
                  </div>

                  <motion.button
                    onClick={handleAgencyClick}
                    disabled={isAgencyLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/30 transition-all flex items-center gap-2"
                  >
                    {isAgencyLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Обработка...
                      </>
                    ) : (
                      'Оформить подписку'
                    )}
                  </motion.button>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Trust Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <GlassCard className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium">Безопасная оплата</div>
                    <div className="text-sm text-slate-400">256-bit SSL шифрование</div>
                  </div>
                </div>

                <div className="hidden md:block w-px h-12 bg-white/10" />

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                    <CreditCard className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-white font-medium">СБП и карты РФ</div>
                    <div className="text-sm text-slate-400">Мир, Visa, Mastercard</div>
                  </div>
                </div>

                <div className="hidden md:block w-px h-12 bg-white/10" />

                <div className="flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {['🇷🇺', '💳', '🏦'].map((emoji, i) => (
                      <div 
                        key={i}
                        className="w-10 h-10 rounded-full bg-white/10 border-2 border-slate-900 flex items-center justify-center text-lg"
                      >
                        {emoji}
                      </div>
                    ))}
                  </div>
                  <div className="text-sm text-slate-400">
                    Работаем<br />по всей России
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* FAQ Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">
                Частые вопросы
              </h2>
              <p className="text-slate-400">
                Не нашли ответ? Напишите нам в поддержку
              </p>
            </div>

            <GlassCard className="p-6 md:p-8">
              <Accordion>
                {faqData.map((faq, index) => (
                  <AccordionItem
                    key={index}
                    title={faq.question}
                    isOpen={openFaq === index}
                    onToggle={() => setOpenFaq(openFaq === index ? null : index)}
                  >
                    {faq.answer}
                  </AccordionItem>
                ))}
              </Accordion>
            </GlassCard>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  )
}
