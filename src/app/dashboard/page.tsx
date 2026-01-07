"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  MessageSquare, 
  Search, 
  ArrowRight,
  TrendingUp,
  Clock,
  FileText,
  Zap
} from 'lucide-react'
import { GlassCard, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { MotionButton } from '@/components/ui/button'

export default function DashboardPage() {
  const tools = [
    {
      icon: Sparkles,
      title: 'SEO Генератор',
      description: 'Создайте оптимизированную карточку товара',
      href: '/dashboard/seo-generator',
      color: 'from-indigo-500 to-purple-600',
      stats: '2,847 генераций'
    },
    {
      icon: MessageSquare,
      title: 'Ответы на отзывы',
      description: 'Сгенерируйте ответ на отзыв покупателя',
      href: '/dashboard/reviews',
      color: 'from-emerald-500 to-teal-600',
      stats: '1,234 ответа'
    },
    {
      icon: Search,
      title: 'Анализ конкурентов',
      description: 'Улучшите карточку конкурента',
      href: '/dashboard/competitor',
      color: 'from-orange-500 to-red-600',
      stats: '567 анализов'
    },
  ]

  const recentActivity = [
    {
      type: 'seo',
      title: 'Кроссовки Nike Air Max',
      time: '5 минут назад',
      marketplace: 'WB'
    },
    {
      type: 'review',
      title: 'Ответ на отзыв (★★★★★)',
      time: '1 час назад',
      marketplace: 'OZON'
    },
    {
      type: 'competitor',
      title: 'Анализ карточки конкурента',
      time: '3 часа назад',
      marketplace: 'WB'
    },
  ]

  const stats = [
    { icon: FileText, label: 'Всего генераций', value: '4,648' },
    { icon: TrendingUp, label: 'Конверсия', value: '+32%' },
    { icon: Clock, label: 'Сэкономлено часов', value: '156' },
    { icon: Zap, label: 'Осталось генераций', value: '87' },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">
          Добро пожаловать, Александр! 👋
        </h1>
        <p className="text-slate-400">
          Выберите инструмент для работы с карточками товаров
        </p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        {stats.map((stat, index) => (
          <GlassCard key={index} className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-indigo-400" />
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </div>
            </div>
          </GlassCard>
        ))}
      </motion.div>

      {/* Tools Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {tools.map((tool, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
          >
            <Link href={tool.href}>
              <GlassCard className="h-full p-6 group cursor-pointer hover:border-indigo-500/30 transition-all">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                  <tool.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {tool.title}
                </h3>
                <p className="text-sm text-slate-400 mb-4">
                  {tool.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-slate-500">{tool.stats}</span>
                  <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </GlassCard>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-white">
              Последняя активность
            </h2>
            <span className="text-sm text-slate-400">Сегодня</span>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  activity.type === 'seo' 
                    ? 'bg-indigo-500/20' 
                    : activity.type === 'review' 
                    ? 'bg-emerald-500/20' 
                    : 'bg-orange-500/20'
                }`}>
                  {activity.type === 'seo' && <Sparkles className="w-5 h-5 text-indigo-400" />}
                  {activity.type === 'review' && <MessageSquare className="w-5 h-5 text-emerald-400" />}
                  {activity.type === 'competitor' && <Search className="w-5 h-5 text-orange-400" />}
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium text-white">{activity.title}</div>
                  <div className="text-xs text-slate-500">{activity.time}</div>
                </div>
                <div className={`px-2 py-1 rounded-lg text-xs font-medium ${
                  activity.marketplace === 'WB' 
                    ? 'bg-purple-500/20 text-purple-400' 
                    : 'bg-blue-500/20 text-blue-400'
                }`}>
                  {activity.marketplace}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}
