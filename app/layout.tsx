import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geradocs — Gerador de Documentos",
  description: "Gere contratos e documentos profissionais em segundos",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-shell font-body antialiased">
        {children}
      </body>
    </html>
  );
}
