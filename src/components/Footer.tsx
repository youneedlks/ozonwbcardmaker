"use client"

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles, Mail, MessageCircle, Github, Twitter } from 'lucide-react'

const Footer = () => {
  const footerLinks = {
    product: [
      { href: '#features', label: 'Возможности' },
      { href: '#pricing', label: 'Тарифы' },
      { href: '/dashboard', label: 'Личный кабинет' },
      { href: '#', label: 'API' },
    ],
    tools: [
      { href: '/dashboard/seo-generator', label: 'SEO Генератор' },
      { href: '/dashboard/reviews', label: 'Ответы на отзывы' },
      { href: '/dashboard/competitor', label: 'Анализ конкурентов' },
    ],
    company: [
      { href: '#about', label: 'О нас' },
      { href: '#', label: 'Блог' },
      { href: '#', label: 'Карьера' },
      { href: '#', label: 'Контакты' },
    ],
    legal: [
      { href: '#', label: 'Конфиденциальность' },
      { href: '#', label: 'Условия использования' },
      { href: '#', label: 'Оферта' },
    ],
  }

  return (
    <footer className="relative border-t border-white/5 bg-slate-950/50">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-indigo-500/5 to-transparent pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-white tracking-tight">
                  CardMaker
                  <span className="gradient-text ml-1">AI</span>
                </span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6 max-w-xs">
              AI-платформа для продавцов маркетплейсов. 
              Генерируйте продающие карточки товаров за секунды.
            </p>
            <div className="flex items-center gap-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <Twitter className="w-5 h-5" />
              </motion.a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Продукт</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Инструменты</h4>
            <ul className="space-y-3">
              {footerLinks.tools.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Компания</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-sm">Правовая информация</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-400 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © 2026 CardMaker AI. Все права защищены.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-slate-500 text-sm">
              Сделано с <span className="text-red-500">♥</span> для продавцов
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
