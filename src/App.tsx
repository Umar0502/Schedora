import { aliasCheck } from '@/lib/alias-check'

function App() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="rounded-xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
        <h1 className="text-3xl font-bold text-indigo-600">Tailwind is working</h1>
        <p className="mt-2 text-slate-600">{aliasCheck}</p>
      </div>
    </main>
  )
}

export default App