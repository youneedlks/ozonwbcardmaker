"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Zap, 
  MessageSquare, 
  Search, 
  ArrowRight, 
  Star,
  CheckCircle2,
  TrendingUp,
  Shield,
  Clock,
  Check
} from 'lucide-react'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import FeaturePreview from '@/components/FeaturePreview'
import { MotionButton } from '@/components/ui/button'
import { GlassCard, CardContent } from '@/components/ui/card'

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

export default function HomePage() {
  const features = [
    {
      icon: Sparkles,
      title: 'SEO Генератор',
      description: 'Создавайте оптимизированные заголовки, описания и ключевые слова для карточек товаров',
      color: 'from-indigo-500 to-purple-600',
      href: '/dashboard/seo-generator'
    },
    {
      icon: MessageSquare,
      title: 'Ответы на отзывы',
      description: 'Генерируйте профессиональные ответы на отзывы покупателей в 3 разных тональностях',
      color: 'from-emerald-500 to-teal-600',
      href: '/dashboard/reviews'
    },
    {
      icon: Search,
      title: 'Анализ конкурентов',
      description: 'Анализируйте и улучшайте карточки конкурентов, делая их на 20% более привлекательными',
      color: 'from-orange-500 to-red-600',
      href: '/dashboard/competitor'
    },
  ]

  const stats = [
    { value: '50K+', label: 'Созданных карточек' },
    { value: '12K+', label: 'Активных продавцов' },
    { value: '98%', label: 'Довольных клиентов' },
    { value: '3 сек', label: 'Среднее время генерации' },
  ]

  const benefits = [
    { icon: TrendingUp, text: 'Увеличение продаж до 40%' },
    { icon: Clock, text: 'Экономия 5+ часов в неделю' },
    { icon: Shield, text: 'Уникальный контент' },
    { icon: Star, text: 'Топ выдачи маркетплейса' },
  ]

  return (
    <>
      <Navigation />
      
      <main className="relative">
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden">
          {/* Animated background orbs */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ 
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          />

          <div className="relative max-w-7xl mx-auto px-6">
            <motion.div
              initial="initial"
              animate="animate"
              variants={stagger}
              className="text-center"
            >
              {/* Badge */}
              <motion.div
                variants={fadeInUp}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-8"
              >
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-sm text-indigo-300">AI-платформа нового поколения</span>
              </motion.div>

              {/* Main heading */}
              <motion.h1
                variants={fadeInUp}
                className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
              >
                <span className="text-white">Создавайте</span>
                <br />
                <span className="gradient-text">продающие карточки</span>
                <br />
                <span className="text-white">за секунды</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={fadeInUp}
                className="text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
              >
                AI-инструменты для продавцов Wildberries и Ozon.
                SEO-оптимизация, ответы на отзывы, анализ конкурентов — всё в одном месте.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
              >
                <Link href="/dashboard/seo-generator">
                  <MotionButton variant="glow" size="xl" className="gap-2 w-full sm:w-auto">
                    <Zap className="w-5 h-5" />
                    Начать бесплатно
                    <ArrowRight className="w-5 h-5" />
                  </MotionButton>
                </Link>
                <Link href="#features">
                  <MotionButton variant="glass" size="xl" className="w-full sm:w-auto">
                    Узнать больше
                  </MotionButton>
                </Link>
              </motion.div>

              {/* Benefits list */}
              <motion.div
                variants={fadeInUp}
                className="flex flex-wrap items-center justify-center gap-6 mb-16"
              >
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2 text-slate-400">
                    <benefit.icon className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm">{benefit.text}</span>
                  </div>
                ))}
              </motion.div>

              {/* Dynamic Feature Preview Slider */}
              <motion.div
                variants={fadeInUp}
                className="relative max-w-4xl mx-auto"
              >
                <FeaturePreview />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="relative py-20 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl md:text-5xl font-bold gradient-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-slate-400 text-sm">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="relative py-32">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Мощные AI-инструменты
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Всё необходимое для создания идеальных карточек товаров
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Link key={index} href={feature.href}>
                  <GlassCard className="h-full p-8 group cursor-pointer">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <feature.icon className="w-7 h-7 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-white mb-3">
                        {feature.title}
                      </h3>
                      <p className="text-slate-400 leading-relaxed mb-4">
                        {feature.description}
                      </p>
                      <div className="flex items-center gap-2 text-indigo-400 group-hover:gap-4 transition-all duration-300">
                        <span className="text-sm font-medium">Попробовать</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </motion.div>
                  </GlassCard>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Preview Section */}
        <section id="pricing" className="relative py-32 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Простые и прозрачные <span className="gradient-text">тарифы</span>
              </h2>
              <p className="text-xl text-slate-400 max-w-2xl mx-auto">
                Начните бесплатно и масштабируйтесь по мере роста бизнеса
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {/* Free Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0 }}
                whileHover={{ y: -5 }}
              >
                <GlassCard className="h-full p-8">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-2">Тест-драйв</h3>
                    <div className="text-3xl font-bold text-white">Бесплатно</div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {['3 SEO-карточки', '10 ответов на отзывы', 'Базовые шаблоны'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                        <Check className="w-4 h-4 text-slate-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/dashboard/seo-generator">
                    <MotionButton variant="ghost" size="lg" className="w-full">
                      Начать бесплатно
                    </MotionButton>
                  </Link>
                </GlassCard>
              </motion.div>

              {/* Pro Plan - Highlighted */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                whileHover={{ y: -5 }}
              >
                <GlassCard className="h-full p-8 border-indigo-500/40 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 relative">
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white text-xs font-semibold rounded-full">
                      Лучший выбор
                    </span>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-2">Масштаб</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white">990 ₽</span>
                      <span className="text-slate-400">/ мес</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {['100 SEO-карточек', 'БЕЗЛИМИТ отзывов', 'Анализ конкурентов', 'API доступ'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-200 text-sm">
                        <Check className="w-4 h-4 text-indigo-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/pricing">
                    <MotionButton variant="glow" size="lg" className="w-full">
                      Выбрать план
                    </MotionButton>
                  </Link>
                </GlassCard>
              </motion.div>

              {/* Seller Plan */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                whileHover={{ y: -5 }}
              >
                <GlassCard className="h-full p-8">
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold text-white mb-2">Селлер</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white">490 ₽</span>
                      <span className="text-slate-400">/ мес</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-6">
                    {['25 SEO-карточек', '100 ответов на отзывы', 'История генераций'].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-slate-300 text-sm">
                        <Check className="w-4 h-4 text-slate-500" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/pricing">
                    <MotionButton variant="outline" size="lg" className="w-full">
                      Выбрать план
                    </MotionButton>
                  </Link>
                </GlassCard>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Link href="/pricing">
                <MotionButton variant="glass" size="lg" className="gap-2">
                  Все тарифы и сравнение
                  <ArrowRight className="w-4 h-4" />
                </MotionButton>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative py-32">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <GlassCard className="p-12 relative overflow-hidden">
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10" />
                
                <div className="relative">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30"
                  >
                    <Sparkles className="w-8 h-8 text-white" />
                  </motion.div>

                  <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Готовы увеличить продажи?
                  </h2>
                  <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
                    Присоединяйтесь к тысячам продавцов, которые уже используют CardMaker AI для роста бизнеса
                  </p>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link href="/dashboard/seo-generator">
                      <MotionButton variant="glow" size="xl" className="gap-2 w-full sm:w-auto">
                        <Zap className="w-5 h-5" />
                        Начать бесплатно
                      </MotionButton>
                    </Link>
                  </div>

                  <div className="flex items-center justify-center gap-6 mt-8 text-slate-400 text-sm">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      Без кредитной карты
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      100 генераций бесплатно
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
