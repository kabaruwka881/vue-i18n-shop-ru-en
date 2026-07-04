import { createI18n } from 'vue-i18n'
import ru from './locales/ru.js'
import en from './locales/en.js'

// Форматы чисел: своя валюта для каждого языка ($n(value, 'currency')).
const numberFormats = {
  ru: {
    currency: { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 },
  },
  en: {
    currency: { style: 'currency', currency: 'USD' },
  },
}

// Форматы дат ($d(date, 'short')).
const datetimeFormats = {
  ru: {
    short: { year: 'numeric', month: 'long', day: 'numeric' },
  },
  en: {
    short: { year: 'numeric', month: 'long', day: 'numeric' },
  },
}

// Правило множественного числа для русского: 4 формы.
// 0 -> «пусто», 1 -> «товар», 2-4 -> «товара», 5+ -> «товаров».
function russianPlural(choice) {
  if (choice === 0) return 0
  const teen = choice > 10 && choice < 20
  const endsWithOne = choice % 10 === 1
  if (!teen && endsWithOne) return 1
  if (!teen && choice % 10 >= 2 && choice % 10 <= 4) return 2
  return 3
}

export default createI18n({
  legacy: true,
  locale: 'ru',
  fallbackLocale: 'en',
  messages: { ru, en },
  numberFormats,
  datetimeFormats,
  pluralRules: {
    ru: russianPlural,
  },
  pluralizationRules: {
    ru: russianPlural,
  },
})
