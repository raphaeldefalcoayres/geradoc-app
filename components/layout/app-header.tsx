'use client'

import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { LogOut, User } from 'lucide-react'

interface AppHeaderProps {
  user?: { email?: string }
}

export function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
      <div />
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-text-secondary font-body">
          <div className="w-7 h-7 rounded-full bg-surface-3 border border-border flex items-center justify-center">
            <User className="w-3.5 h-3.5 text-text-muted" strokeWidth={1.5} />
          </div>
          <span className="hidden md:block">{user?.email}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-sm text-text-muted font-body hover:text-text-primary transition-colors duration-[150ms] px-2 py-1.5 rounded-lg hover:bg-surface-3"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          <span className="hidden md:block">Sair</span>
        </button>
      </div>
    </header>
  )
}
