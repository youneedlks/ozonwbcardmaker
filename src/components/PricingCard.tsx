"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Check, Loader2, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PricingCardProps {
  name: string
  price: number
  originalPrice?: number
  period: string
  features: string[]
  variant: 'ghost' | 'solid' | 'highlighted'
  badge?: string
  buttonText?: string
  index?: number
  isYearly?: boolean
}

const PricingCard = ({
  name,
  price,
  originalPrice,
  period,
  features,
  variant,
  badge,
  buttonText = 'Выбрать план',
  index = 0,
  isYearly = false
}: PricingCardProps) => {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsLoading(false)
  }

  const cardStyles = {
    ghost: "bg-white/5 border-white/10 hover:border-white/20",
    solid: "bg-white/5 border-white/20 hover:border-indigo-500/30",
    highlighted: "bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-indigo-500/10 border-indigo-500/40 hover:border-indigo-500/60 shadow-xl shadow-indigo-500/10 ring-1 ring-indigo-500/20"
  }

  const buttonStyles = {
    ghost: "bg-white/10 hover:bg-white/20 text-white border border-white/20",
    solid: "bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/30",
    highlighted: "bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white shadow-lg shadow-indigo-500/40"
  }

  return (
    // ==========================================
    // OUTER CONTAINER (The Anchor)
    // - relative: anchor for absolute badge
    // - overflow-visible: CRITICAL - badge must not be clipped!
    // ==========================================
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="relative"
      style={{ overflow: 'visible' }}
    >
      {/* ==========================================
          THE BADGE (First Child - Sibling to Card Body)
          - Sits OUTSIDE the card, on top of border
          - z-[999] ensures it's always on top
          ========================================== */}
      {badge && (
        <div 
          className="absolute -top-4 left-1/2 -translate-x-1/2 z-[999] whitespace-nowrap"
        >
          <div 
            className="flex items-center gap-1.5 px-4 py-1 rounded-full text-[11px] font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 border border-white/30"
            style={{
              boxShadow: '0 0 15px rgba(99, 102, 241, 0.6)'
            }}
          >
            <Sparkles className="w-3 h-3" />
            {badge}
          </div>
        </div>
      )}

      {/* ==========================================
          THE CARD BODY (Second Child)
          - Contains all card content
          - overflow-hidden + rounded corners ONLY here
          - backdrop-blur and glassmorphism here
          ========================================== */}
      <div 
        className={cn(
          "rounded-3xl border backdrop-blur-xl p-8 transition-all duration-300 overflow-hidden",
          cardStyles[variant],
          badge && "pt-6" // Extra top padding when badge is present
        )}
      >
        {/* Header */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
          <div className="flex items-baseline gap-2">
            {originalPrice && originalPrice > price && (
              <span className="text-lg text-slate-500 line-through">
                {originalPrice.toLocaleString('ru-RU')} ₽
              </span>
            )}
            <span className="text-4xl font-bold text-white">
              {price === 0 ? 'Бесплатно' : `${price.toLocaleString('ru-RU')} ₽`}
            </span>
            {price > 0 && (
              <span className="text-slate-400 text-sm">/ {period}</span>
            )}
          </div>
          {isYearly && price > 0 && originalPrice && (
            <p className="text-emerald-400 text-sm mt-2 flex items-center gap-1">
              <Check className="w-3 h-3" />
              Экономия {Math.round((originalPrice - price) * 12).toLocaleString('ru-RU')} ₽ в год
            </p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8">
          {features.map((feature, idx) => (
            <motion.li
              key={idx}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + idx * 0.05 }}
              className="flex items-start gap-3"
            >
              <div className={cn(
                "w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                variant === 'highlighted' 
                  ? "bg-indigo-500/30 text-indigo-300" 
                  : "bg-white/10 text-slate-400"
              )}>
                <Check className="w-3 h-3" />
              </div>
              <span className={cn(
                "text-sm",
                variant === 'highlighted' ? "text-slate-200" : "text-slate-300"
              )}>
                {feature}
              </span>
            </motion.li>
          ))}
        </ul>

        {/* Button */}
        <motion.button
          onClick={handleClick}
          disabled={isLoading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className={cn(
            "w-full py-3.5 px-6 rounded-xl font-medium transition-all duration-300 flex items-center justify-center gap-2",
            buttonStyles[variant],
            isLoading && "opacity-80 cursor-not-allowed"
          )}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Обработка...
            </>
          ) : (
            buttonText
          )}
        </motion.button>
      </div>
    </motion.div>
  )
}

export default PricingCard
