import { LoginForm } from "@/components/auth/login-form";
import { FileText } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-shell flex items-center justify-center p-4">
      <div className="w-full max-w-[1000px] bg-shell rounded-shell shadow-shell overflow-hidden flex min-h-[600px]">
        {/* Left branding */}
        <div className="hidden md:flex flex-col justify-between flex-1 bg-outer p-12">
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
              Gere contratos profissionais em segundos
            </h1>
            <p className="font-body text-white/70 text-lg leading-relaxed">
              Templates prontos, formulários dinâmicos e documentos DOCX com um
              clique.
            </p>

            <div className="flex flex-col gap-3 mt-2">
              {[
                "5 templates profissionais prontos",
                "Geração automática em DOCX",
                "Histórico de documentos",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center">
                    <svg
                      className="w-3 h-3 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <span className="font-body text-white/80 text-sm">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <p className="font-body text-white/40 text-xs">
            © 2026 Geradocs. Todos os direitos reservados.
          </p>
        </div>

        {/* Right form */}
        <div className="flex-1 flex flex-col justify-center p-10 md:p-12 max-w-[480px] bg-white">
          <div className="mb-8">
            <h2 className="font-display text-2xl font-bold text-text-primary tracking-tight">
              Bem-vindo de volta
            </h2>
            <p className="font-body text-text-muted text-sm mt-2">
              Entre com sua conta para continuar.
            </p>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  );
}
