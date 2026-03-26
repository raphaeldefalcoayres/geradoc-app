import { RegisterForm } from "@/components/auth/register-form";
import { FileText } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-outer flex items-center justify-center p-4">
      <div className="w-full max-w-[1000px] bg-shell rounded-shell shadow-shell overflow-hidden flex min-h-[600px]">
        <div className="hidden md:flex flex-col justify-between flex-1 bg-primary p-12">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <span className="font-display text-xl font-bold text-white tracking-tight">
              Geradocs
            </span>
          </div>
          <div className="flex flex-col gap-5">
            <h1 className="font-display text-4xl font-extrabold text-white leading-[1.15] tracking-[-0.04em]">
              Comece a gerar documentos hoje
            </h1>
            <p className="font-body text-white/70 text-lg leading-relaxed">
              Crie sua conta gratuita e acesse todos os templates profissionais.
            </p>
          </div>
          <p className="font-body text-white/40 text-xs">
            © 2026 Geradocs. Todos os direitos reservados.
          </p>
        </div>

        <div className="flex-1 flex flex-col justify-center p-10 md:p-12 max-w-[480px] bg-white">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-text-primary tracking-tight">
              Criar conta
            </h2>
            <p className="font-body text-text-muted text-sm mt-2">
              Preencha os dados para começar.
            </p>
          </div>
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
