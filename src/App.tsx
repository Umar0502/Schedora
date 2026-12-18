import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

function App() {
  const highlighted = true

  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <div className="w-full max-w-md rounded-xl border bg-card p-8 text-card-foreground shadow-sm">
        <h1 className="text-2xl font-semibold tracking-tight">Schedora UI foundation</h1>
        <p className={cn('mt-2 text-sm text-muted-foreground', highlighted && 'font-medium')}>
          Tailwind, the @ alias, the cn helper and shadcn/ui are wired together.
        </p>
        <div className="mt-6 flex gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
        </div>
      </div>
    </main>
  )
}

export default App
