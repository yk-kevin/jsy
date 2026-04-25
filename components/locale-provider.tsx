'use client'

import { createContext, useContext } from 'react'
import type { ReactNode } from 'react'
import type { Locale } from '@/lib/site'

type LocaleContextValue = {
  locale: Locale
  setLocale: (nextLocale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)
const fixedLocale: Locale = 'ja'
const noopSetLocale = () => {}

export function LocaleProvider({ children }: { children: ReactNode }) {
  return (
    <LocaleContext.Provider
      value={{
        locale: fixedLocale,
        setLocale: noopSetLocale,
      }}
    >
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)

  if (!context) {
    throw new Error('useLocale must be used within LocaleProvider')
  }

  return context
}
