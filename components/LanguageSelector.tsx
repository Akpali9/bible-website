'use client'

import { useLanguages, useBibleVersions } from '@/lib/hooks'
import { useBibleContext } from '@/lib/context'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Globe } from 'lucide-react'

export function LanguageSelector() {
  const { languages, loading } = useLanguages()
  const { selectedLanguage, setSelectedLanguage } = useBibleContext()

  if (loading || languages.length === 0) {
    return null
  }

  return (
    <Select
      value={selectedLanguage}
      onValueChange={setSelectedLanguage}
      disabled={loading}
    >
      <SelectTrigger className="w-full">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <SelectValue placeholder="Select Language" />
        </div>
      </SelectTrigger>
      <SelectContent>
        {languages.map((lang) => (
          <SelectItem key={lang.code} value={lang.code}>
            <div className="flex flex-col">
              <span className="font-medium">{lang.name}</span>
              <span className="text-xs text-muted-foreground">
                {lang.nativeName}
              </span>
            </div>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
