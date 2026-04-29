'use client'

import { BibleVersion } from '@/lib/hooks'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

interface VersionSelectorProps {
  versions: BibleVersion[]
  selectedVersion: BibleVersion | null
  onVersionChange: (version: BibleVersion) => void
  loading?: boolean
}

export function VersionSelector({
  versions,
  selectedVersion,
  onVersionChange,
  loading = false,
}: VersionSelectorProps) {
  const groupedByLang = versions.reduce(
    (acc, version) => {
      if (!acc[version.languageCode]) {
        acc[version.languageCode] = []
      }
      acc[version.languageCode].push(version)
      return acc
    },
    {} as Record<string, BibleVersion[]>
  )

  return (
    <Select
      value={selectedVersion?.id || ''}
      onValueChange={(versionId) => {
        const version = versions.find((v) => v.id === versionId)
        if (version) onVersionChange(version)
      }}
      disabled={loading || versions.length === 0}
    >
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select Bible Version" />
      </SelectTrigger>
      <SelectContent className="max-h-96">
        {Object.entries(groupedByLang).map(([langCode, langs]) => (
          <div key={langCode}>
            <div className="px-2 py-1.5 text-sm font-semibold text-muted-foreground">
              {langCode.toUpperCase()}
            </div>
            {langs.map((version) => (
              <SelectItem key={version.id} value={version.id}>
                <div className="flex flex-col">
                  <span className="font-medium">{version.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {version.abbreviation}
                  </span>
                </div>
              </SelectItem>
            ))}
          </div>
        ))}
      </SelectContent>
    </Select>
  )
}
