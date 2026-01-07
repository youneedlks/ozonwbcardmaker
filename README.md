# CardMaker AI 🚀

AI-платформа для продавцов маркетплейсов Wildberries и OZON. Создавайте продающие карточки товаров за секунды.

## 🎨 Особенности

- **Modern Clean Dark** дизайн с glassmorphism эффектами
- Плавные анимации с Framer Motion
- Адаптивный интерфейс (Mobile-first)
- Оптимизированная цветовая палитра: Deep Slate (#0f172a) + Electric Indigo (#6366f1)

## 🛠 Технологии

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** shadcn/ui (кастомизировано)
- **Icons:** Lucide React
- **State Management:** React Context / Zustand (готово для интеграции)

## 📦 Установка

```bash
# Клонирование репозитория
cd cardmaker-ai

# Установка зависимостей
npm install --legacy-peer-deps

# Запуск в режиме разработки
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000) в браузере.

## 📱 Страницы

### Landing Page (/)
- Hero секция с превью AI генератора
- Статистика платформы
- Карточки 3 основных инструментов
- CTA секция

### Dashboard (/dashboard)
- Боковая навигация с индикатором подписки
- Обзор всех инструментов
- Статистика использования
- История активности

### SEO Генератор (/dashboard/seo-generator)
- Ввод названия товара и характеристик
- Переключатель WB/OZON
- Генерация заголовка, описания и ключевых слов
- Кнопки копирования для каждой секции

### Ответы на отзывы (/dashboard/reviews)
- Вставка текста отзыва
- Выбор рейтинга (1-5 звёзд)
- 3 варианта ответа: Официальный, Дружелюбный, С юмором

### Анализ конкурентов (/dashboard/competitor)
- Ввод текста или URL карточки конкурента
- Анализ и улучшение описания
- Сравнение "До/После"
- Статистика улучшений

### Настройки (/dashboard/settings)
- Управление профилем
- Настройки темы
- Информация о подписке

## 🔮 Готово для интеграции

Код структурирован для лёгкой интеграции с API:

```typescript
// Пример интеграции с OpenAI/DeepSeek
// src/app/api/generate/route.ts

export async function POST(request: Request) {
  const { productName, features, marketplace } = await request.json()
  
  // Ваш код для вызова AI API
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    // ...
  })
  
  return Response.json(result)
}
```

## 🎯 TODO для продакшена

- [ ] Интеграция с OpenAI/DeepSeek API
- [ ] Аутентификация пользователей
- [ ] База данных для сохранения генераций
- [ ] Система подписок и оплаты
- [ ] Парсинг карточек с WB/OZON по URL
- [ ] Экспорт в форматы маркетплейсов

## 📄 Лицензия

MIT License

---

Сделано с ❤️ для продавцов маркетплейсов
