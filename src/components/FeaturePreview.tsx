"use client"

import React, { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, MessageSquare, Search, ChevronLeft, ChevronRight } from 'lucide-react'
import { GlassCard } from '@/components/ui/card'

// Feature data with corrected navigation paths
const features = [
  {
    id: 'seo',
    icon: Sparkles,
    title: 'SEO Генератор',
    color: 'from-indigo-500 to-purple-600',
    accentColor: 'indigo',
    glowColor: 'shadow-indigo-500/40',
    hoverGlow: 'hover:shadow-indigo-500/50',
    shadowColor: 'rgba(99, 102, 241, 0.5)',
    href: '/dashboard/seo-generator',
    input: {
      label: 'Ваш ввод',
      productName: 'Кроссовки Nike Air Max 90',
      description: 'Легендарные кроссовки с амортизацией Air, удобная посадка, стильный дизайн...',
      tags: ['WB', 'OZON'],
      activeTag: 0
    },
    output: {
      label: 'AI Результат',
      titleLabel: 'Заголовок',
      title: 'Nike Air Max 90 | Кроссовки мужские оригинал | Амортизация Air',
      subtitle: 'SEO Keywords',
      keywords: ['кроссовки', 'nike', 'air max', 'мужские', 'оригинал'],
      labelColor: 'text-indigo-400'
    },
    buttonText: 'Сгенерировать',
    badges: {
      left: { text: '3 сек генерация', bg: 'bg-indigo-500/20', border: 'border-indigo-500/30', textColor: 'text-indigo-400' },
      right: { text: '+40% конверсия', bg: 'bg-emerald-500/20', border: 'border-emerald-500/30', textColor: 'text-emerald-400' }
    }
  },
  {
    id: 'reviews',
    icon: MessageSquare,
    title: 'Ответы на отзывы',
    color: 'from-emerald-500 to-teal-600',
    accentColor: 'emerald',
    glowColor: 'shadow-emerald-500/40',
    hoverGlow: 'hover:shadow-emerald-500/50',
    shadowColor: 'rgba(16, 185, 129, 0.5)',
    href: '/dashboard/reviews',
    input: {
      label: 'Отзыв покупателя',
      productName: '',
      description: 'Товар пришел бракованный, коробка мятая. Очень разочарован качеством. Ожидал большего за такую цену...',
      tags: ['★☆☆☆☆'],
      activeTag: 0,
      isReview: true
    },
    output: {
      label: 'AI Ответ',
      titleLabel: 'Ответ',
      title: 'Добрый день! Нам очень жаль, что ваш заказ прибыл в ненадлежащем виде. Мы ценим обратную связь и готовы решить вопрос...',
      subtitle: 'Тон ответа',
      keywords: ['Официальный', 'Дружелюбный', 'С юмором'],
      labelColor: 'text-emerald-400',
      isResponse: true
    },
    buttonText: 'Ответить',
    badges: {
      left: { text: 'Умный тон', bg: 'bg-teal-500/20', border: 'border-teal-500/30', textColor: 'text-teal-400' },
      right: { text: '5★ рейтинг', bg: 'bg-yellow-500/20', border: 'border-yellow-500/30', textColor: 'text-yellow-400' }
    }
  },
  {
    id: 'competitor',
    icon: Search,
    title: 'Анализ конкурентов',
    color: 'from-orange-500 to-red-600',
    accentColor: 'orange',
    glowColor: 'shadow-orange-500/40',
    hoverGlow: 'hover:shadow-orange-500/50',
    shadowColor: 'rgba(249, 115, 22, 0.5)',
    href: '/dashboard/competitor',
    input: {
      label: 'Текст конкурента',
      productName: '',
      description: 'кросовки найк хорошие кросовки быстрая доставка качество норм цена низкая покупайте не пожелеете!!!',
      tags: ['WB карточка'],
      activeTag: 0,
      isCompetitor: true
    },
    output: {
      label: 'Улучшенная версия',
      titleLabel: 'Результат',
      title: '🔥 Nike — культовые кроссовки для активного образа жизни! ✅ Премиальное качество ✅ Быстрая доставка по РФ...',
      subtitle: 'Улучшения',
      keywords: ['+SEO', '+Эмодзи', '+Структура', '+УТП'],
      labelColor: 'text-orange-400',
      isImproved: true
    },
    buttonText: 'Улучшить',
    badges: {
      left: { text: 'Глубокий анализ', bg: 'bg-orange-500/20', border: 'border-orange-500/30', textColor: 'text-orange-400' },
      right: { text: 'ТОП-1 выдачи', bg: 'bg-red-500/20', border: 'border-red-500/30', textColor: 'text-red-400' }
    }
  }
]

// Smooth spring transition
const slideTransition = {
  type: "spring",
  stiffness: 280,
  damping: 26,
  mass: 0.9
}

// Direction-aware variants
const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 100 : -100,
    opacity: 0,
    scale: 0.98
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 100 : -100,
    opacity: 0,
    scale: 0.98
  })
}

const FeaturePreview = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [isPaused, setIsPaused] = useState(false)
  const [progress, setProgress] = useState(0)

  const SLIDE_DURATION = 6000
  const PROGRESS_INTERVAL = 50

  const nextSlide = useCallback(() => {
    setDirection(1)
    setCurrentIndex((prev) => (prev + 1) % features.length)
    setProgress(0)
  }, [])

  const prevSlide = useCallback(() => {
    setDirection(-1)
    setCurrentIndex((prev) => (prev - 1 + features.length) % features.length)
    setProgress(0)
  }, [])

  const goToSlide = useCallback((index: number) => {
    if (index === currentIndex) return
    setDirection(index > currentIndex ? 1 : -1)
    setCurrentIndex(index)
    setProgress(0)
  }, [currentIndex])

  // Auto-play (pauses on hover - no visual indicator)
  useEffect(() => {
    if (isPaused) return

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + (100 / (SLIDE_DURATION / PROGRESS_INTERVAL))
        if (newProgress >= 100) {
          nextSlide()
          return 0
        }
        return newProgress
      })
    }, PROGRESS_INTERVAL)

    return () => clearInterval(progressTimer)
  }, [isPaused, nextSlide])

  const currentFeature = features[currentIndex]

  const getArrowGlowClass = () => {
    switch (currentFeature.accentColor) {
      case 'indigo': return 'hover:shadow-indigo-500/30 hover:border-indigo-500/40'
      case 'emerald': return 'hover:shadow-emerald-500/30 hover:border-emerald-500/40'
      case 'orange': return 'hover:shadow-orange-500/30 hover:border-orange-500/40'
      default: return 'hover:shadow-indigo-500/30'
    }
  }

  return (
    <div 
      className="relative w-full max-w-4xl mx-auto"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Container with padding for badges */}
      <div className="relative px-8 sm:px-14 lg:px-20 py-12">
        
        {/* Left Arrow - Desktop */}
        <motion.button
          onClick={prevSlide}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`
            hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-30
            w-11 h-11 items-center justify-center
            bg-white/10 backdrop-blur-xl border border-white/20 rounded-full
            text-white/60 hover:text-white hover:bg-white/20
            transition-all duration-300 shadow-lg
            ${getArrowGlowClass()}
          `}
          aria-label="Предыдущий слайд"
        >
          <ChevronLeft className="w-5 h-5" />
        </motion.button>

        {/* Right Arrow - Desktop */}
        <motion.button
          onClick={nextSlide}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className={`
            hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-30
            w-11 h-11 items-center justify-center
            bg-white/10 backdrop-blur-xl border border-white/20 rounded-full
            text-white/60 hover:text-white hover:bg-white/20
            transition-all duration-300 shadow-lg
            ${getArrowGlowClass()}
          `}
          aria-label="Следующий слайд"
        >
          <ChevronRight className="w-5 h-5" />
        </motion.button>

        {/* Main Slider */}
        <div className="relative" style={{ minHeight: '480px' }}>
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slideTransition}
              style={{ 
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                willChange: 'transform, opacity'
              }}
              className="w-full"
            >
              {/* Card wrapper */}
              <div className="relative">
                
                {/* Left Badge - DECORATIVE, pointer-events-none, positioned BOTTOM-LEFT to avoid overlap */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0, y: [0, 5, 0] }}
                  transition={{ 
                    opacity: { delay: 0.3, duration: 0.4 },
                    x: { delay: 0.3, duration: 0.4 },
                    y: { duration: 3.5, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute -left-3 sm:-left-5 lg:-left-8 z-20 pointer-events-none"
                  style={{ bottom: '-12px' }}
                >
                  <div className={`px-3 py-1.5 rounded-xl backdrop-blur-xl ${currentFeature.badges.left.bg} border ${currentFeature.badges.left.border} shadow-lg scale-90`}>
                    <span className={`text-xs font-semibold whitespace-nowrap ${currentFeature.badges.left.textColor}`}>
                      {currentFeature.badges.left.text}
                    </span>
                  </div>
                </motion.div>

                {/* Right Badge - DECORATIVE, pointer-events-none */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, y: [0, -6, 0] }}
                  transition={{ 
                    opacity: { delay: 0.35, duration: 0.4 },
                    x: { delay: 0.35, duration: 0.4 },
                    y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
                  }}
                  className="absolute -right-2 sm:-right-4 lg:-right-6 top-10 z-20 pointer-events-none"
                >
                  <div className={`px-3 py-1.5 rounded-xl backdrop-blur-xl ${currentFeature.badges.right.bg} border ${currentFeature.badges.right.border} shadow-lg scale-90`}>
                    <span className={`text-xs font-semibold whitespace-nowrap ${currentFeature.badges.right.textColor}`}>
                      {currentFeature.badges.right.text}
                    </span>
                  </div>
                </motion.div>

                {/* Main Card */}
                <GlassCard className="relative overflow-visible">
                  {/* Top accent */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${currentFeature.color} rounded-t-3xl`} />
                  
                  {/* Content */}
                  <div className="p-6 sm:p-8 pb-20">
                    {/* Header */}
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                      className="flex items-center justify-center gap-2 mb-6"
                    >
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${currentFeature.color} flex items-center justify-center shadow-lg ${currentFeature.glowColor}`}>
                        <currentFeature.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white font-semibold text-lg">{currentFeature.title}</span>
                    </motion.div>

                    {/* Two columns */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* Input */}
                      <motion.div 
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-slate-400 text-sm">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${currentFeature.color}`} />
                          {currentFeature.input.label}
                        </div>
                        <div className="space-y-3">
                          {currentFeature.input.productName && (
                            <div className="h-11 bg-white/5 rounded-xl border border-white/10 px-4 flex items-center text-slate-300 text-sm">
                              {currentFeature.input.productName}
                            </div>
                          )}
                          <div className={`${currentFeature.input.productName ? 'h-24' : 'min-h-[100px]'} bg-white/5 rounded-xl border border-white/10 p-4`}>
                            {currentFeature.input.isReview && (
                              <div className="flex items-center gap-2 mb-2">
                                <span className="text-yellow-400">★☆☆☆☆</span>
                                <span className="text-xs text-slate-500">Негативный</span>
                              </div>
                            )}
                            {currentFeature.input.isCompetitor && (
                              <div className="text-xs text-red-400/80 mb-2">⚠️ Много ошибок</div>
                            )}
                            <p className="text-slate-400 text-sm leading-relaxed">{currentFeature.input.description}</p>
                          </div>
                          <div className="flex gap-2">
                            {currentFeature.input.tags.map((tag, idx) => (
                              <span
                                key={tag}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium ${
                                  idx === currentFeature.input.activeTag
                                    ? `bg-gradient-to-r ${currentFeature.color} text-white`
                                    : 'bg-white/5 text-slate-400 border border-white/10'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>

                      {/* Output */}
                      <motion.div 
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="flex items-center gap-2 text-sm">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                          <span className="text-emerald-400">{currentFeature.output.label}</span>
                        </div>
                        <div className="space-y-3">
                          <div className="relative rounded-xl border border-white/10 p-4 overflow-hidden">
                            <div className={`absolute inset-0 bg-gradient-to-r ${currentFeature.color} opacity-5`} />
                            <div className="relative">
                              <div className={`text-xs mb-1 ${currentFeature.output.labelColor}`}>
                                {currentFeature.output.titleLabel}
                              </div>
                              <div className="text-white text-sm leading-relaxed">
                                {currentFeature.output.title}
                              </div>
                            </div>
                          </div>
                          <div className="bg-white/5 rounded-xl border border-white/10 p-4">
                            <div className="text-xs text-slate-500 mb-2">{currentFeature.output.subtitle}</div>
                            <div className="flex flex-wrap gap-1.5">
                              {currentFeature.output.keywords.map((kw) => (
                                <span
                                  key={kw}
                                  className={`px-2 py-1 rounded text-xs ${
                                    currentFeature.output.isImproved
                                      ? 'bg-emerald-500/20 text-emerald-300'
                                      : 'bg-white/10 text-slate-300'
                                  }`}
                                >
                                  {kw}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* ACTION BUTTON - Centered, HIGHEST z-index z-[70] */}
                  <div 
                    className="absolute bottom-0 left-0 right-0 flex justify-center" 
                    style={{ transform: 'translateY(50%)' }}
                  >
                    <Link 
                      href={currentFeature.href}
                      className="relative z-[70]"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        className={`
                          px-8 py-4 
                          bg-gradient-to-r ${currentFeature.color} 
                          rounded-2xl 
                          flex items-center gap-3 
                          text-white font-semibold
                          cursor-pointer
                          transition-shadow duration-300
                        `}
                        style={{ 
                          boxShadow: `0 15px 50px ${currentFeature.shadowColor}`,
                          willChange: 'transform'
                        }}
                      >
                        <currentFeature.icon className="w-5 h-5" />
                        <span>{currentFeature.buttonText}</span>
                      </motion.button>
                    </Link>
                  </div>
                </GlassCard>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation: Mobile arrows + Dots */}
        <div className="flex items-center justify-center gap-3 mt-16">
          {/* Left Arrow - Mobile */}
          <motion.button
            onClick={prevSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`
              lg:hidden flex w-9 h-9 items-center justify-center
              bg-white/10 backdrop-blur-xl border border-white/20 rounded-full
              text-white/60 hover:text-white
              ${getArrowGlowClass()}
            `}
          >
            <ChevronLeft className="w-4 h-4" />
          </motion.button>

          {/* Dots */}
          <div className="flex items-center gap-4">
            {features.map((feature, index) => {
              const isActive = index === currentIndex
              return (
                <button
                  key={feature.id}
                  onClick={() => goToSlide(index)}
                  className="group flex flex-col items-center gap-2 focus:outline-none"
                >
                  <div className="relative w-12 h-12">
                    <div className={`absolute inset-0 rounded-full border-2 transition-all ${
                      isActive ? 'border-white/30' : 'border-white/10 group-hover:border-white/20'
                    }`} />
                    
                    {isActive && (
                      <svg className="absolute inset-0 -rotate-90 w-12 h-12">
                        <defs>
                          <linearGradient id={`g-${feature.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                            {feature.accentColor === 'indigo' && <>
                              <stop offset="0%" stopColor="#6366f1" />
                              <stop offset="100%" stopColor="#a855f7" />
                            </>}
                            {feature.accentColor === 'emerald' && <>
                              <stop offset="0%" stopColor="#10b981" />
                              <stop offset="100%" stopColor="#14b8a6" />
                            </>}
                            {feature.accentColor === 'orange' && <>
                              <stop offset="0%" stopColor="#f97316" />
                              <stop offset="100%" stopColor="#ef4444" />
                            </>}
                          </linearGradient>
                        </defs>
                        <circle
                          cx="24" cy="24" r="22"
                          fill="none"
                          stroke={`url(#g-${feature.id})`}
                          strokeWidth="2.5"
                          strokeDasharray={`${(progress / 100) * 138} 138`}
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                    
                    <div className={`absolute inset-0 flex items-center justify-center transition-all ${
                      isActive ? 'scale-100' : 'scale-70 opacity-50 group-hover:opacity-70'
                    }`}>
                      <feature.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-500'}`} />
                    </div>
                  </div>
                  
                  <span className={`text-xs font-medium hidden sm:block ${
                    isActive ? 'text-white' : 'text-slate-500'
                  }`}>
                    {feature.title.split(' ')[0]}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right Arrow - Mobile */}
          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`
              lg:hidden flex w-9 h-9 items-center justify-center
              bg-white/10 backdrop-blur-xl border border-white/20 rounded-full
              text-white/60 hover:text-white
              ${getArrowGlowClass()}
            `}
          >
            <ChevronRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </div>
  )
}

export default FeaturePreview
