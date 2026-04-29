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

  return (
    <Select
      value={selectedLanguage}
      onValueChange={setSelectedLanguage}
      disabled={loading || languages.length === 0}
    >
      <SelectTrigger className="w-full">
        <div className="flex items-center gap-2">
          <Globe className="h-4 w-4" />
          <SelectValue placeholder={loading ? "Loading..." : "Select Language"} />
        </div>
      </SelectTrigger>
      <SelectContent>
        {languages.length > 0 ? (
          languages.map((lang) => (
            <SelectItem key={lang.code} value={lang.code}>
              <span>{lang.name}</span>
            </SelectItem>
          ))
        ) : (
          <div className="p-2 text-sm text-muted-foreground">Loading languages...</div>
        )}
      </SelectContent>
    </Select>
  )
}
