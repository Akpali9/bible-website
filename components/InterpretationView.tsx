'use client'

import { Interpretation } from '@/lib/hooks'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AlertCircle } from 'lucide-react'

interface InterpretationViewProps {
  interpretations: Interpretation[]
  loading?: boolean
}

export function InterpretationView({
  interpretations,
  loading = false,
}: InterpretationViewProps) {
  if (loading) {
    return (
      <div className="animate-pulse space-y-3">
        <div className="h-20 bg-muted rounded-lg"></div>
      </div>
    )
  }

  if (!interpretations || interpretations.length === 0) {
    return (
      <Card className="p-4 bg-muted/50 border-dashed">
        <div className="flex gap-2 items-start">
          <AlertCircle className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
          <div className="text-sm text-muted-foreground">
            <p className="font-medium mb-1">No commentaries available</p>
            <p className="text-xs">More interpretations will be added over time.</p>
          </div>
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {interpretations.map((interpretation) => (
        <Card key={interpretation.id} className="p-4 bg-muted/20">
          <div className="flex items-start gap-3">
            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary" className="text-xs">
                  {interpretation.commentarySource}
                </Badge>
                {interpretation.scholar && (
                  <span className="text-xs text-muted-foreground">
                    by {interpretation.scholar}
                  </span>
                )}
              </div>
              <p className="text-sm leading-relaxed text-foreground/90">
                {interpretation.text}
              </p>
            </div>
          </div>
        </Card>
      ))}
    </div>
  )
}
