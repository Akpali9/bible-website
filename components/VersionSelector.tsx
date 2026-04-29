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
        <SelectValue placeholder={loading ? "Loading versions..." : "Select Bible Version"} />
      </SelectTrigger>
      <SelectContent className="max-h-96">
        {versions.length > 0 ? (
          versions.map((version) => (
            <SelectItem key={version.id} value={version.id}>
              <span>{version.name} ({version.abbreviation})</span>
            </SelectItem>
          ))
        ) : (
          <div className="p-2 text-sm text-muted-foreground">Loading versions...</div>
        )}
      </SelectContent>
    </Select>
  )
}
