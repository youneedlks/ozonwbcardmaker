"use client"

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Sparkles, 
  Copy, 
  Check, 
  RefreshCw,
  Wand2,
  FileText,
  Tag,
  Loader2
} from 'lucide-react'
import { GlassCard } from '@/components/ui/card'
import { MotionButton, Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

// Mock AI response generator
const mockGenerateSEO = (productName: string, features: string, marketplace: string) => {
  const title = marketplace === 'wb' 
    ? `${productName} | Оригинал | Быстрая доставка | Гарантия качества`
    : `${productName} — купить с доставкой | Официальный магазин`
  
  const description = `🔥 ${productName} — идеальный выбор для тех, кто ценит качество!

✅ Преимущества:
${features.split(',').map(f => `• ${f.trim()}`).join('\n')}

📦 Быстрая доставка по всей России
💯 100% оригинальный товар
🔄 Гарантия возврата 14 дней
⭐ Более 1000+ положительных отзывов

${marketplace === 'wb' ? '🟣 Wildberries официальный продавец' : '🔵 OZON сертифицированный магазин'}

Закажите прямо сейчас и получите скидку на следующий заказ! Количество ограничено.

#${productName.replace(/\s+/g, '')} #${marketplace === 'wb' ? 'Wildberries' : 'OZON'} #ОригинальныйТовар #БыстраяДоставка #КачествоГарантировано`

  const keywords = [
    productName.toLowerCase(),
    ...productName.split(' ').map(w => w.toLowerCase()),
    'купить',
    'доставка',
    'оригинал',
    marketplace === 'wb' ? 'wildberries' : 'ozon',
    'качество',
    'гарантия',
    ...features.split(',').map(f => f.trim().toLowerCase()).slice(0, 5)
  ].filter((v, i, a) => a.indexOf(v) === i)

  return {
    title,
    description,
    keywords
  }
}

export default function SEOGeneratorPage() {
  const [productName, setProductName] = useState('')
  const [features, setFeatures] = useState('')
  const [marketplace, setMarketplace] = useState('wb')
  const [isGenerating, setIsGenerating] = useState(false)
  const [result, setResult] = useState<{
    title: string
    description: string
    keywords: string[]
  } | null>(null)
  const [copied, setCopied] = useState<string | null>(null)

  const handleGenerate = async () => {
    if (!productName || !features) return
    
    setIsGenerating(true)
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    const generated = mockGenerateSEO(productName, features, marketplace)
    setResult(generated)
    setIsGenerating(false)
  }

  const handleCopy = async (text: string, type: string) => {
    await navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleReset = () => {
    setProductName('')
    setFeatures('')
    setResult(null)
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            SEO Генератор
          </h1>
        </div>
        <p className="text-slate-400">
          Создайте оптимизированную карточку товара для маркетплейса за секунды
        </p>
      </motion.div>

      {/* Main Content - Split View */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard className="p-6">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-indigo-500" />
              <span className="text-sm font-medium text-slate-300">Ваши данные</span>
            </div>

            <div className="space-y-6">
              {/* Product Name */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Название товара
                </label>
                <Input
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Например: Кроссовки Nike Air Max 90"
                  className="h-12"
                />
              </div>

              {/* Features */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Ключевые характеристики
                </label>
                <Textarea
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  placeholder="Перечислите через запятую: амортизация Air, кожаный верх, классический дизайн, удобная посадка"
                  className="min-h-[140px]"
                />
                <p className="text-xs text-slate-500 mt-2">
                  Укажите 3-7 ключевых преимуществ товара
                </p>
              </div>

              {/* Marketplace Toggle */}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Маркетплейс
                </label>
                <ToggleGroup 
                  type="single" 
                  value={marketplace}
                  onValueChange={(value) => value && setMarketplace(value)}
                  className="justify-start"
                >
                  <ToggleGroupItem value="wb" className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    Wildberries
                  </ToggleGroupItem>
                  <ToggleGroupItem value="ozon" className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    OZON
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <MotionButton
                  variant="glow"
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleGenerate}
                  disabled={!productName || !features || isGenerating}
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Генерация...
                    </>
                  ) : (
                    <>
                      <Wand2 className="w-5 h-5" />
                      Сгенерировать
                    </>
                  )}
                </MotionButton>
                {result && (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleReset}
                    className="gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Output Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <GlassCard className="p-6 h-full">
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${result ? 'bg-emerald-500 animate-pulse' : 'bg-slate-500'}`} />
              <span className="text-sm font-medium text-slate-300">
                {result ? 'AI Результат' : 'Результат появится здесь'}
              </span>
            </div>

            <AnimatePresence mode="wait">
              {isGenerating ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-[400px] text-center"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4"
                  >
                    <Sparkles className="w-8 h-8 text-white" />
                  </motion.div>
                  <p className="text-slate-400">AI создаёт идеальную карточку...</p>
                  <p className="text-slate-500 text-sm mt-2">Это займёт несколько секунд</p>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Title */}
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-indigo-400" />
                        <span className="text-xs text-indigo-400 font-medium">Заголовок</span>
                      </div>
                      <button
                        onClick={() => handleCopy(result.title, 'title')}
                        className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        {copied === 'title' ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                    </div>
                    <p className="text-white font-medium">{result.title}</p>
                  </div>

                  {/* Description */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-400 font-medium">Описание</span>
                        <span className="text-xs text-slate-500">
                          ({result.description.length} символов)
                        </span>
                      </div>
                      <button
                        onClick={() => handleCopy(result.description, 'description')}
                        className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        {copied === 'description' ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                    </div>
                    <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed max-h-[200px] overflow-y-auto">
                      {result.description}
                    </p>
                  </div>

                  {/* Keywords */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-slate-400" />
                        <span className="text-xs text-slate-400 font-medium">SEO Keywords</span>
                      </div>
                      <button
                        onClick={() => handleCopy(result.keywords.join(', '), 'keywords')}
                        className="p-1.5 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        {copied === 'keywords' ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4 text-slate-400" />
                        )}
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.keywords.map((keyword, index) => (
                        <motion.span
                          key={keyword}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.05 }}
                          className="px-3 py-1 bg-indigo-500/20 border border-indigo-500/30 rounded-xl text-xs text-indigo-300"
                        >
                          {keyword}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Copy All Button */}
                  <MotionButton
                    variant="glass"
                    size="lg"
                    className="w-full gap-2"
                    onClick={() => handleCopy(
                      `Заголовок:\n${result.title}\n\nОписание:\n${result.description}\n\nКлючевые слова:\n${result.keywords.join(', ')}`,
                      'all'
                    )}
                  >
                    {copied === 'all' ? (
                      <>
                        <Check className="w-4 h-4" />
                        Скопировано!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Копировать всё
                      </>
                    )}
                  </MotionButton>
                </motion.div>
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center h-[400px] text-center"
                >
                  <div className="w-20 h-20 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center mb-4">
                    <Sparkles className="w-10 h-10 text-slate-600" />
                  </div>
                  <p className="text-slate-500 mb-2">Заполните форму слева</p>
                  <p className="text-slate-600 text-sm">
                    AI сгенерирует оптимизированную карточку товара
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        </motion.div>
      </div>

      {/* Tips Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8"
      >
        <GlassCard className="p-6">
          <h3 className="text-lg font-semibold text-white mb-4">💡 Советы для лучших результатов</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-slate-400">
            <div className="p-4 rounded-xl bg-white/5">
              <div className="font-medium text-white mb-1">Будьте конкретны</div>
              <p>Укажите бренд, модель и основные характеристики товара</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="font-medium text-white mb-1">Выделите УТП</div>
              <p>Опишите уникальные преимущества вашего товара перед конкурентами</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="font-medium text-white mb-1">Используйте ключевые слова</div>
              <p>Включите слова, по которым покупатели ищут похожие товары</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}
