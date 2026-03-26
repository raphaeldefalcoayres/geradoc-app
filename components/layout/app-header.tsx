'use client'

import { supabase } from '@/lib/supabase/client'
import { getUserLabel } from '@/lib/utils/user-display'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { LogOut } from 'lucide-react'
import { useEffect, useState } from 'react'

interface AppHeaderProps {
  user?: { email?: string }
}

export function AppHeader({ user }: AppHeaderProps) {
  const router = useRouter()
  const [email, setEmail] = useState<string | null>(user?.email ?? null)
  const [plan, setPlan] = useState<string | null>(null)
  const [fullName, setFullName] = useState<string | null>(null)

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  useEffect(() => {
    const load = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession()

      if (!session) {
        setEmail(user?.email ?? null)
        setPlan(null)
        setFullName(null)
        return
      }

      setEmail(session.user.email ?? null)

      const { data } = await supabase
        .from('profiles')
        .select('plan, full_name')
        .eq('id', session.user.id)
        .maybeSingle()

      setPlan((data?.plan as string | undefined) ?? 'free')
      setFullName((data?.full_name as string | undefined) ?? null)
    }

    load()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      load()
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [user?.email])

  const label = (plan ?? 'free').toUpperCase()
  const userLabel = getUserLabel({ email, fullName })

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 shrink-0">
      <div />
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 text-sm text-text-secondary font-body">
          <Link
            href="/profile"
            className="w-7 h-7 rounded-full bg-surface-3 border border-border flex items-center justify-center text-[11px] font-semibold tracking-wide text-text-muted hover:text-text-primary hover:bg-white transition-colors duration-150"
            aria-label="Abrir perfil"
            title="Perfil"
          >
            {userLabel.avatarText}
          </Link>
          <span className="hidden md:block">{userLabel.displayName}</span>
          <span className="hidden md:inline-flex items-center rounded-full border border-border bg-surface-3 px-2 py-0.5 text-[11px] font-semibold tracking-wide text-text-muted">
            {label}
          </span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 text-sm text-text-muted font-body hover:text-text-primary transition-colors duration-150 px-2 py-1.5 rounded-lg hover:bg-surface-3"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.5} />
          <span className="hidden md:block">Sair</span>
        </button>
      </div>
    </header>
  )
}
