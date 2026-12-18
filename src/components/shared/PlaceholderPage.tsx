import { Link, useParams } from 'react-router'

export function PlaceholderPage({ title }: { title: string }) {
  const { businessSlug } = useParams()

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 text-card-foreground shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {businessSlug && (
          <p className="mt-2 text-sm text-muted-foreground">Business: {businessSlug}</p>
        )}
        <p className="mt-2 text-sm text-muted-foreground">Placeholder page. Not implemented yet.</p>
        <Link
          to="/"
          className="mt-6 inline-block text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          Back to home
        </Link>
      </div>
    </main>
  )
}
