import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin', 'cyrillic'],
  variable: '--font-geist',
})

export const metadata: Metadata = {
  title: 'CardMaker AI — AI-инструменты для продавцов маркетплейсов',
  description: 'Создавайте продающие карточки товаров для Wildberries и Ozon с помощью искусственного интеллекта. SEO-оптимизация, ответы на отзывы, анализ конкурентов.',
  keywords: 'wildberries, ozon, маркетплейс, карточка товара, seo, ai, искусственный интеллект',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru" className="dark">
      <body className={`${inter.variable} font-sans antialiased bg-slate-950 text-white`}>
        {/* Background effects */}
        <div className="fixed inset-0 bg-grid-pattern opacity-50 pointer-events-none" />
        <div className="fixed inset-0 bg-radial-gradient pointer-events-none" />
        
        {/* Main content */}
        <div className="relative min-h-screen">
          {children}
        </div>
      </body>
    </html>
  )
}
