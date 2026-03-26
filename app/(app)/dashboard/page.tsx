import { DashboardDocs } from "@/components/dashboard/dashboard-docs";
import { DashboardStats } from "@/components/dashboard/dashboard-stats";
import { TemplateShortcuts } from "@/components/dashboard/template-shortcuts";
import { PageHeader } from "@/components/ui/page-header";
import { getTemplates } from "@/lib/services/templates/get-templates";
import { Template } from "@/lib/types/database";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  let templates: Template[] = [];
  try {
    templates = await getTemplates();
  } catch {
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        badge="Dashboard"
        title="Bem-vindo ao Geradocs"
        subtitle="Gere documentos profissionais em segundos com nossos templates."
      />

      <DashboardStats totalTemplates={templates.length} />

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <DashboardDocs />
        <TemplateShortcuts templates={templates} />
      </div>
    </div>
  );
}
