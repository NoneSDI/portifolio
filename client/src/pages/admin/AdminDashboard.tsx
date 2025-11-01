import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { BarChart3, FileText, Zap } from "lucide-react";

export default function AdminDashboard() {
  const { data: projects = [] } = trpc.portfolio.projects.useQuery();
  const { data: skills = [] } = trpc.portfolio.skills.useQuery();
  const { data: socialLinks = [] } = trpc.portfolio.socialLinks.useQuery();

  const stats = [
    {
      title: "Projetos",
      value: projects.length,
      description: "Projetos publicados",
      icon: FileText,
      color: "text-blue-500",
    },
    {
      title: "Skills",
      value: skills.length,
      description: "Tecnologias adicionadas",
      icon: Zap,
      color: "text-amber-500",
    },
    {
      title: "Links Sociais",
      value: socialLinks.length,
      description: "Redes sociais conectadas",
      icon: BarChart3,
      color: "text-green-500",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          Bem-vindo ao painel administrativo do seu portfólio
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Bem-vindo ao Painel Admin</CardTitle>
          <CardDescription>
            Aqui você pode gerenciar todos os conteúdos do seu portfólio
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-4 rounded-lg border border-border hover:bg-card/50 transition-colors cursor-pointer">
              <h3 className="font-semibold mb-2">Gerenciar Projetos</h3>
              <p className="text-sm text-muted-foreground">
                Adicione, edite ou remova seus projetos
              </p>
            </div>
            <div className="p-4 rounded-lg border border-border hover:bg-card/50 transition-colors cursor-pointer">
              <h3 className="font-semibold mb-2">Gerenciar Skills</h3>
              <p className="text-sm text-muted-foreground">
                Atualize suas tecnologias e competências
              </p>
            </div>
            <div className="p-4 rounded-lg border border-border hover:bg-card/50 transition-colors cursor-pointer">
              <h3 className="font-semibold mb-2">Gerenciar Links</h3>
              <p className="text-sm text-muted-foreground">
                Configure seus links sociais
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

