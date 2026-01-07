"use client"

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  Sparkles, 
  MessageSquare, 
  Search, 
  Settings,
  CreditCard,
  LogOut,
  ChevronLeft,
  Zap
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isCollapsed?: boolean
  onToggle?: () => void
}

const DashboardSidebar = ({ isCollapsed = false, onToggle }: SidebarProps) => {
  const pathname = usePathname()

  const mainLinks = [
    {
      href: '/dashboard',
      icon: LayoutDashboard,
      label: 'Дашборд',
      exact: true
    },
    {
      href: '/dashboard/seo-generator',
      icon: Sparkles,
      label: 'SEO Генератор',
      badge: 'NEW'
    },
    {
      href: '/dashboard/reviews',
      icon: MessageSquare,
      label: 'Ответы на отзывы'
    },
    {
      href: '/dashboard/competitor',
      icon: Search,
      label: 'Анализ конкурентов'
    },
  ]

  const bottomLinks = [
    {
      href: '/dashboard/settings',
      icon: Settings,
      label: 'Настройки'
    },
  ]

  const isActive = (href: string, exact?: boolean) => {
    if (exact) return pathname === href
    return pathname.startsWith(href)
  }

  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={cn(
        "fixed left-0 top-0 bottom-0 z-40 flex flex-col bg-slate-900/50 backdrop-blur-xl border-r border-white/5 transition-all duration-300",
        isCollapsed ? "w-20" : "w-72"
      )}
    >
      {/* Logo */}
      <div className="p-6 border-b border-white/5">
        <Link href="/" className="flex items-center gap-3">
          <motion.div
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.5 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/30 flex-shrink-0"
          >
            <Sparkles className="w-5 h-5 text-white" />
          </motion.div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col"
            >
              <span className="text-lg font-bold text-white tracking-tight">
                CardMaker
                <span className="gradient-text ml-1">AI</span>
              </span>
              <span className="text-[10px] text-slate-500 -mt-1">
                PRO версия
              </span>
            </motion.div>
          )}
        </Link>
      </div>

      {/* Billing Status */}
      {!isCollapsed && (
        <div className="px-4 py-3">
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-500/10 to-purple-500/10 border border-indigo-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-white">Пробный период</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>87 / 100 генераций</span>
            </div>
            <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '87%' }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
        {mainLinks.map((link) => {
          const active = isActive(link.href, link.exact)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group relative",
                active 
                  ? "bg-indigo-500/20 text-white" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              {active && (
                <motion.div
                  layoutId="sidebar-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <link.icon className={cn(
                "w-5 h-5 flex-shrink-0 transition-colors",
                active ? "text-indigo-400" : "group-hover:text-indigo-400"
              )} />
              {!isCollapsed && (
                <span className="font-medium text-sm">{link.label}</span>
              )}
              {!isCollapsed && link.badge && (
                <span className="ml-auto px-2 py-0.5 bg-indigo-500 text-white text-[10px] font-medium rounded-full">
                  {link.badge}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* Bottom links */}
      <div className="px-4 py-4 border-t border-white/5 space-y-2">
        {bottomLinks.map((link) => {
          const active = isActive(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300",
                active 
                  ? "bg-white/10 text-white" 
                  : "text-slate-400 hover:text-white hover:bg-white/5"
              )}
            >
              <link.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && (
                <span className="font-medium text-sm">{link.label}</span>
              )}
            </Link>
          )
        })}
        
        {/* User section */}
        <div className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 mt-4",
          isCollapsed && "justify-center"
        )}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-medium">А</span>
          </div>
          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">Александр</div>
              <div className="text-xs text-slate-500 truncate">alex@example.com</div>
            </div>
          )}
          {!isCollapsed && (
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  )
}

export default DashboardSidebar
