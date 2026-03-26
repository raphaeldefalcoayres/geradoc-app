'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { registerSchema, RegisterFormData } from '@/lib/validators/auth'
import { supabase } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export function RegisterForm() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  })

  async function onSubmit(data: RegisterFormData) {
    setError(null)
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    })
    if (error) {
      setError(error.message)
      return
    }
    setSuccess(true)
    setTimeout(() => router.push('/login'), 2000)
  }

  if (success) {
    return (
      <div className="text-center py-4">
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-3">
          <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <p className="font-body text-text-primary font-semibold">Conta criada!</p>
        <p className="font-body text-text-muted text-sm mt-1">Redirecionando para o login...</p>
      </div>
    )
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

      {error && (
        <p className="text-sm text-red-500 font-body bg-red-50 border border-red-200 rounded-card-sm px-4 py-3">
          {error}
        </p>
      )}

      <Button type="submit" loading={isSubmitting} className="w-full mt-1">
        Criar conta
      </Button>

      <p className="text-center text-sm text-text-muted font-body">
        Já tem conta?{' '}
        <Link href="/login" className="text-accent font-semibold hover:underline">
          Entrar
        </Link>
      </p>
    </form>
  )
}
