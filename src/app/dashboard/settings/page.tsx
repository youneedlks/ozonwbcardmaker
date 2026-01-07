"use client"

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Settings, 
  User, 
  Bell, 
  CreditCard,
  Key,
  Shield,
  Globe,
  Moon,
  Sun,
  Check
} from 'lucide-react'
import { GlassCard } from '@/components/ui/card'
import { Button, MotionButton } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export default function SettingsPage() {
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const settingsSections = [
    {
      icon: User,
      title: 'Профиль',
      description: 'Управление личными данными'
    },
    {
      icon: Bell,
      title: 'Уведомления',
      description: 'Настройки оповещений'
    },
    {
      icon: CreditCard,
      title: 'Подписка',
      description: 'Управление тарифом'
    },
    {
      icon: Key,
      title: 'API ключи',
      description: 'Интеграция с другими сервисами'
    },
  ]

  return (
    <div className="p-8 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-500 to-slate-600 flex items-center justify-center">
            <Settings className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white">
            Настройки
          </h1>
        </div>
        <p className="text-slate-400">
          Управление аккаунтом и предпочтениями
        </p>
      </motion.div>

      {/* Quick Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid md:grid-cols-2 gap-4 mb-8"
      >
        {settingsSections.map((section, index) => (
          <GlassCard 
            key={index} 
            className="p-4 cursor-pointer hover:border-white/20 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                <section.icon className="w-5 h-5 text-slate-300" />
              </div>
              <div>
                <div className="text-white font-medium">{section.title}</div>
                <div className="text-sm text-slate-500">{section.description}</div>
              </div>
            </div>
          </GlassCard>
        ))}
      </motion.div>

      {/* Profile Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <GlassCard className="p-6">
          <h2 className="text-xl font-semibold text-white mb-6">Профиль</h2>
          
          <div className="space-y-6">
            {/* Avatar */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-2xl font-bold text-white">А</span>
              </div>
              <div>
                <Button variant="outline" size="sm">
                  Изменить фото
                </Button>
              </div>
            </div>

            {/* Form */}
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Имя
                </label>
                <Input defaultValue="Александр" className="h-12" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Email
                </label>
                <Input defaultValue="alex@example.com" className="h-12" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Телефон
                </label>
                <Input defaultValue="+7 (999) 123-45-67" className="h-12" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Компания
                </label>
                <Input placeholder="Название вашей компании" className="h-12" />
              </div>
            </div>

            {/* Theme Toggle */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-white font-medium">Тёмная тема</div>
                  <div className="text-sm text-slate-500">Включена по умолчанию</div>
                </div>
              </div>
              <div className="w-12 h-6 bg-indigo-500 rounded-full relative cursor-pointer">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow" />
              </div>
            </div>

            {/* Language */}
            <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-slate-400" />
                <div>
                  <div className="text-white font-medium">Язык</div>
                  <div className="text-sm text-slate-500">Выберите язык интерфейса</div>
                </div>
              </div>
              <div className="px-4 py-2 bg-white/10 rounded-xl text-sm text-white">
                🇷🇺 Русский
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4">
              <MotionButton 
                variant="glow" 
                size="lg" 
                className="gap-2"
                onClick={handleSave}
              >
                {saved ? (
                  <>
                    <Check className="w-5 h-5" />
                    Сохранено!
                  </>
                ) : (
                  'Сохранить изменения'
                )}
              </MotionButton>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      {/* Subscription Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-8"
      >
        <GlassCard className="p-6 border-indigo-500/30">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-white font-semibold">Пробный период</div>
                <div className="text-sm text-slate-400">Осталось 87 генераций из 100</div>
              </div>
            </div>
            <MotionButton variant="glow" size="default">
              Обновить до PRO
            </MotionButton>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}
