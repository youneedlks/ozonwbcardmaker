"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Search, 
  Copy, 
  Check,
  Loader2,
  RefreshCw,
  TrendingUp,
  Sparkles,
  AlertCircle
} from 'lucide-react'
import { GlassCard } from '@/components/ui/card'
import { MotionButton, Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

// Mock competitor analysis
const mockAnalyzeCompetitor = (text: string) => {
  // Simulate analysis and rewriting
  const improvements = [
    'Добавлены эмоциональные триггеры',
    'Улучшена структура описания',
    'Добавлены УТП и преимущества',
    'Оптимизированы ключевые слова',
    'Добавлен призыв к действию'
  ]

  const originalWordCount = text.split(' ').length
  const rewrittenText = `🔥 ${text.slice(0, 50)}... — ваш идеальный выбор!

✨ Почему выбирают нас:
• Премиальное качество материалов
• Тщательный контроль на каждом этапе
• Стильный современный дизайн
• Универсальность использования

💯 Наши гарантии:
✅ 100% оригинальный товар
✅ Быстрая доставка по всей России
✅ Возврат в течение 14 дней
✅ Профессиональная консультация

⭐ Более 5000+ довольных покупателей уже оценили качество!

🎁 СПЕЦИАЛЬНОЕ ПРЕДЛОЖЕНИЕ: Закажите сегодня и получите скидку на следующий заказ!

📦 Успейте заказать — количество ограничено!`

  return {
    original: text,
    rewritten: rewrittenText,
    improvements,
    stats: {
      originalLength: text.length,
      newLength: rewrittenText.length,
      engagementIncrease: '+23%',
      keywordsAdded: 12
    }
  }
}

export default function CompetitorPage() {
  const [inputType, setInputType] = useState('text')
  const [competitorUrl, setCompetitorUrl] = useState('')
  const [competitorText, setCompetitorText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [result, setResult] = useState<ReturnType<typeof mockAnalyzeCompetitor> | null>(null)
  const [copied, setCopied] = useState(false)

  const handleAnalyze = async () => {
    const text = inputType === 'url' ? 'Пример текста из URL конкурента. Кроссовки высокого качества для активного отдыха.' : competitorText
    if (!text) return
    
    setIsAnalyzing(true)
    await new Promise(resolve => setTimeout(resolve, 2500))
    
    const analysis = mockAnalyzeCompetitor(text)
    setResult(analysis)
    setIsAnalyzing(false)
  }

  const handleCopy = async () => {
    if (!result) return
    await navigator.clipboard.writeText(result.rewritten)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleReset = () => {
    setCompetitorUrl('')
    setCompetitorText('')
    setResult(null)
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center">
            <Search className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            Анализ конкурентов
          </h1>
        </div>
        <p className="text-slate-400">
          Проанализируйте и улучшите карточку конкурента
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
          <Tabs value={inputType} onValueChange={setInputType}>
            <TabsList className="mb-6">
              <TabsTrigger value="text">Вставить текст</TabsTrigger>
              <TabsTrigger value="url">Ссылка на карточку</TabsTrigger>
            </TabsList>

            <TabsContent value="text">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Описание карточки конкурента
                </label>
                <Textarea
                  value={competitorText}
                  onChange={(e) => setCompetitorText(e.target.value)}
                  placeholder="Вставьте текст описания карточки конкурента..."
                  className="min-h-[180px]"
                />
              </div>
            </TabsContent>

            <TabsContent value="url">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Ссылка на карточку
                </label>
                <Input
                  value={competitorUrl}
                  onChange={(e) => setCompetitorUrl(e.target.value)}
                  placeholder="https://www.wildberries.ru/catalog/..."
                  className="h-12"
                />
                <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  Поддерживаются ссылки Wildberries и OZON
                </p>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex gap-3 mt-6">
            <MotionButton
              variant="glow"
              size="lg"
              className="flex-1 gap-2"
              onClick={handleAnalyze}
              disabled={(!competitorText && !competitorUrl) || isAnalyzing}
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Анализ...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Проанализировать и улучшить
                </>
              )}
            </MotionButton>
            {result && (
              <Button variant="outline" size="lg" onClick={handleReset}>
                <RefreshCw className="w-4 h-4" />
              </Button>
            )}
          </div>
        </GlassCard>
      </motion.div>

      {/* Results */}
      <AnimatePresence mode="wait">
        {isAnalyzing ? (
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
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center mb-4"
            >
              <Search className="w-8 h-8 text-white" />
            </motion.div>
            <p className="text-slate-400">AI анализирует карточку конкурента...</p>
            <p className="text-slate-500 text-sm mt-2">Выявляем слабые места и улучшаем текст</p>
          </motion.div>
        ) : result ? (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Прирост вовлечённости', value: result.stats.engagementIncrease, icon: TrendingUp },
                { label: 'Было символов', value: result.stats.originalLength, icon: Search },
                { label: 'Стало символов', value: result.stats.newLength, icon: Sparkles },
                { label: 'Добавлено ключевых слов', value: result.stats.keywordsAdded, icon: Search },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard className="p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <stat.icon className="w-4 h-4 text-orange-400" />
                      <span className="text-xs text-slate-400">{stat.label}</span>
                    </div>
                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>

            {/* Improvements */}
            <GlassCard className="p-6">
              <h3 className="text-lg font-semibold text-white mb-4">✨ Внесённые улучшения</h3>
              <div className="flex flex-wrap gap-2">
                {result.improvements.map((improvement, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-xl text-sm text-emerald-300"
                  >
                    ✓ {improvement}
                  </motion.span>
                ))}
              </div>
            </GlassCard>

            {/* Before/After Comparison */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Original */}
              <GlassCard className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 rounded-full bg-slate-500" />
                  <span className="text-sm font-medium text-slate-400">Оригинал конкурента</span>
                </div>
                <div className="p-4 rounded-xl bg-white/5 border border-white/10 min-h-[200px]">
                  <p className="text-sm text-slate-400 whitespace-pre-wrap">
                    {result.original}
                  </p>
                </div>
              </GlassCard>

              {/* Rewritten */}
              <GlassCard className="p-6 border-emerald-500/30">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-sm font-medium text-emerald-400">Улучшенная версия</span>
                  </div>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors text-sm"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-400" />
                        <span className="text-emerald-400">Скопировано</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-slate-400" />
                        <span className="text-slate-300">Копировать</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 min-h-[200px]">
                  <p className="text-sm text-white whitespace-pre-wrap leading-relaxed">
                    {result.rewritten}
                  </p>
                </div>
              </GlassCard>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
              <Search className="w-10 h-10 text-slate-600" />
            </div>
            <p className="text-slate-500">Вставьте текст или ссылку на карточку конкурента</p>
            <p className="text-slate-600 text-sm mt-1">AI улучшит описание на 20%+ по эффективности</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
