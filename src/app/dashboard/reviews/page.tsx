"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MessageSquare, 
  Star, 
  Copy, 
  Check,
  Smile,
  Briefcase,
  Laugh,
  Loader2,
  RefreshCw
} from 'lucide-react'
import { GlassCard } from '@/components/ui/card'
import { MotionButton, Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'

// Mock responses generator
const mockGenerateResponses = (review: string, rating: number) => {
  const isPositive = rating >= 4
  
  return {
    formal: isPositive 
      ? `Уважаемый покупатель!\n\nБлагодарим Вас за высокую оценку и положительный отзыв о нашем товаре. Мы рады, что Вы остались довольны покупкой.\n\nВаше мнение очень важно для нас и помогает улучшать качество обслуживания. Будем рады видеть Вас снова!\n\nС уважением,\nКоманда магазина`
      : `Уважаемый покупатель!\n\nБлагодарим Вас за обратную связь. Приносим извинения за доставленные неудобства.\n\nМы внимательно изучили Ваш отзыв и примем все необходимые меры для исправления ситуации. Пожалуйста, свяжитесь с нами для решения вопроса.\n\nС уважением,\nКоманда магазина`,
    
    friendly: isPositive
      ? `Привет! 😊\n\nОгромное спасибо за такой тёплый отзыв! Нам очень приятно, что товар пришёлся вам по душе.\n\nМы старались, и ваши слова — лучшая награда для нас! Ждём вас снова, и пусть каждая покупка приносит только радость! 💫\n\nДо встречи!`
      : `Привет! 😔\n\nСпасибо, что написали. Очень жаль, что ваши ожидания не оправдались.\n\nМы обязательно разберёмся в ситуации! Напишите нам в личные сообщения — постараемся всё исправить и найти решение, которое вас устроит.\n\nНадеемся на понимание! 🙏`,
    
    humorous: isPositive
      ? `Ух ты! 🎉\n\nТакой отзыв — как бальзам на душу после тяжёлого рабочего дня! Спасибо огромное!\n\nМы тут все расплылись в улыбках, читая ваши слова. Заходите ещё — у нас тут всегда рады хорошим людям и их хорошему настроению! 🌟\n\nОбнимаем виртуально! 🤗`
      : `Ох... 😅\n\nНу, как говорится, не всегда всё идёт по плану. Спасибо, что рассказали — без обратной связи мы бы так и думали, что всё отлично!\n\nДавайте исправлять ситуацию вместе? Напишите нам — придумаем, как сделать так, чтобы вы ушли с улыбкой! 😊\n\nДержим кулачки! 🤞`
  }
}

export default function ReviewsPage() {
  const [review, setReview] = useState('')
  const [rating, setRating] = useState(5)
  const [isGenerating, setIsGenerating] = useState(false)
  const [responses, setResponses] = useState<{
    formal: string
    friendly: string
    humorous: string
  } | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!review) return
    
    setIsGenerating(true)
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    const generated = mockGenerateResponses(review, rating)
    setResponses(generated)
    setIsGenerating(false)
  }

  const handleCopy = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const responseCards = [
    { key: 'formal', icon: Briefcase, label: 'Официальный', color: 'from-slate-500 to-slate-600' },
    { key: 'friendly', icon: Smile, label: 'Дружелюбный', color: 'from-emerald-500 to-teal-600' },
    { key: 'humorous', icon: Laugh, label: 'С юмором', color: 'from-orange-500 to-yellow-600' },
  ]

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            Ответы на отзывы
          </h1>
        </div>
        <p className="text-slate-400">
          Генерируйте профессиональные ответы на отзывы покупателей
        </p>
      </motion.div>

      {/* Input Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8"
      >
        <GlassCard className="p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Review Input */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                Текст отзыва покупателя
              </label>
              <Textarea
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Вставьте текст отзыва покупателя..."
                className="min-h-[160px]"
              />
            </div>

            {/* Rating & Actions */}
            <div className="flex flex-col justify-between">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">
                  Оценка отзыва
                </label>
                <div className="flex gap-2 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="p-2 rounded-xl hover:bg-white/10 transition-all"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= rating 
                            ? 'text-yellow-400 fill-yellow-400' 
                            : 'text-slate-600'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-sm text-slate-500">
                  {rating >= 4 ? '🎉 Положительный отзыв' : rating >= 3 ? '😐 Нейтральный отзыв' : '😔 Негативный отзыв'}
                </p>
              </div>

              <div className="flex gap-3">
                <MotionButton
                  variant="glow"
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleGenerate}
                  disabled={!review || isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Генерация...
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-5 h-5" />
                      Сгенерировать ответы
                    </>
                  )}
                </MotionButton>
                {responses && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => { setReview(''); setResponses(null); }}
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {isGenerating ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center mb-4"
            >
              <MessageSquare className="w-8 h-8 text-white" />
            </motion.div>
            <p className="text-slate-400">AI подбирает идеальные ответы...</p>
          </motion.div>
        ) : responses ? (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {responseCards.map((card, index) => (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="h-full p-6 hover:border-white/20 transition-colors">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                        <card.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm font-medium text-white">{card.label}</span>
                    </div>
                    <button
                      onClick={() => handleCopy(responses[card.key as keyof typeof responses], card.key)}
                      className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      {copied === card.key ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-400" />
                      )}
                    </button>
                  </div>
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                    <p className="text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                      {responses[card.key as keyof typeof responses]}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <MessageSquare className="w-10 h-10 text-slate-600" />
            </div>
            <p className="text-slate-500">Вставьте отзыв покупателя выше</p>
            <p className="text-slate-600 text-sm mt-1">AI сгенерирует 3 варианта ответа</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
