'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { BibleVersion } from './hooks'

interface BibleContextType {
  selectedLanguage: string
  selectedVersion: BibleVersion | null
  setSelectedLanguage: (lang: string) => void
  setSelectedVersion: (version: BibleVersion | null) => void
}

const BibleContext = createContext<BibleContextType | undefined>(undefined)

export function BibleProvider({ children }: { children: React.ReactNode }) {
  const [selectedLanguage, setSelectedLanguage] = useState('en')
  const [selectedVersion, setSelectedVersion] = useState<BibleVersion | null>(
    null
  )
  const [mounted, setMounted] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedLang = localStorage.getItem('selectedLanguage') || 'en'
    setSelectedLanguage(savedLang)
    setMounted(true)
  }, [])

  // Save language to localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem('selectedLanguage', selectedLanguage)
    }
  }, [selectedLanguage, mounted])

  // Save version to localStorage
  useEffect(() => {
    if (mounted && selectedVersion) {
      localStorage.setItem('selectedVersionId', selectedVersion.id)
      localStorage.setItem(
        'selectedVersionData',
        JSON.stringify(selectedVersion)
      )
    }
  }, [selectedVersion, mounted])

  return (
    <BibleContext.Provider
      value={{
        selectedLanguage,
        selectedVersion,
        setSelectedLanguage,
        setSelectedVersion,
      }}
    >
      {children}
    </BibleContext.Provider>
  )
}

export function useBibleContext() {
  const context = useContext(BibleContext)
  if (context === undefined) {
    throw new Error('useBibleContext must be used within BibleProvider')
  }
  return context
}
