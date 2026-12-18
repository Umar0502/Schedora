import { useParams } from 'react-router'
import { cn } from '@/lib/utils'

interface PagePlaceholderProps {
  title: string
  /** Dashboard pages get their heading from the header, so they hide this one. */
  showHeading?: boolean
}

/** Content-only placeholder for pages that render inside a layout shell. */
export function PagePlaceholder({ title, showHeading = true }: PagePlaceholderProps) {
  const { businessSlug } = useParams()

  return (
    <div>
      {showHeading && <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>}
      {businessSlug && (
        <p className="mt-2 text-sm text-muted-foreground">Business: {businessSlug}</p>
      )}
      <div
        className={cn(
          'rounded-lg border border-dashed p-8 text-sm text-muted-foreground',
          (showHeading || businessSlug) && 'mt-6',
        )}
      >
        {title} is not built yet. This space is reserved for it.
      </div>
    </div>
  )
}
