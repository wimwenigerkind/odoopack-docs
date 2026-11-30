import { en } from './en'

export const locales = ['en'] as const

export type Locale = (typeof locales)[number]

const dictionaries = { en }

export function dictionary(locale: string | undefined) {
  return dictionaries[(locale ?? 'en') as Locale] ?? en
}

/** A page's address in a locale: English has no prefix. */
export function localePath(locale: Locale, path: string): string {
  if (locale === 'en') {
    return path
  }

  return path === '/' ? `/${locale}` : `/${locale}${path}`
}
