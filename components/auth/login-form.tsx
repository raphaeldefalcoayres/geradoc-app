'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, LoginFormData } from '@/lib/validators/auth'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { MailCheck } from 'lucide-react'

export function LoginForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [emailNotConfirmed, setEmailNotConfirmed] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginFormData) {
    setError(null)
    setEmailNotConfirmed(false)
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })
    if (error) {
      if (error.code === 'email_not_confirmed') {
        setEmailNotConfirmed(true)
      } else {
        setError('Email ou senha inválidos.')
      }
      return
    }
    router.push('/dashboard')
    router.refresh()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <Input
        id="email"
        type="email"
        label="Email"
        placeholder="seu@email.com"
        required
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        id="password"
        type="password"
        label="Senha"
        placeholder="••••••••"
        required
        error={errors.password?.message}
        {...register('password')}
      />

      {emailNotConfirmed && (
        <div className="flex items-start gap-3 bg-blue-50 border border-blue-200 rounded-card-sm px-4 py-3">
          <MailCheck className="w-4 h-4 text-accent mt-0.5 shrink-0" strokeWidth={1.5} />
          <div>
            <p className="text-sm font-semibold text-accent font-body">Confirme seu email</p>
            <p className="text-xs text-blue-700 font-body mt-0.5">
              Enviamos um link de confirmação para o seu email. Verifique sua caixa de entrada (e o spam) antes de entrar.
            </p>
          </div>
        </div>
      )}

      {error && (
        <p className="text-sm text-red-500 font-body bg-red-50 border border-red-200 rounded-card-sm px-4 py-3">
          {error}
        </p>
      )}

      <Button type="submit" loading={isSubmitting} className="w-full mt-1">
        Entrar
      </Button>

      <p className="text-center text-sm text-text-muted font-body">
        Não tem conta?{' '}
        <Link href="/register" className="text-accent font-semibold hover:underline">
          Criar conta
        </Link>
      </p>
    </form>
  )
}
