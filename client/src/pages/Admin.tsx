import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import AdminProjects from "@/pages/admin/AdminProjects";
import AdminSkills from "@/pages/admin/AdminSkills";
import AdminLinks from "@/pages/admin/AdminLinks";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";

export default function Admin() {
  const { user, isAuthenticated, loading } = useAuth();
  const [location] = useLocation();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Mostrar loading enquanto verifica autenticação
  if (loading || !mounted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto" />
          <p className="text-muted-foreground">Carregando painel...</p>
        </div>
      </div>
    );
  }

  // Se não está autenticado, mostrar tela de login
  if (!isAuthenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-white to-blue-50">
        <div className="text-center space-y-6 max-w-md">
          <div>
            <h1 className="text-3xl font-bold">Painel Administrativo</h1>
            <p className="text-muted-foreground mt-2">
              Você precisa estar autenticado para acessar o painel
            </p>
          </div>
          <Button size="lg" asChild className="w-full">
            <a href={getLoginUrl()}>Fazer Login</a>
          </Button>
        </div>
      </div>
    );
  }

  // Se está autenticado mas não é admin
  if (user?.role !== "admin") {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-white to-blue-50">
        <div className="text-center space-y-6 max-w-md">
          <div>
            <h1 className="text-3xl font-bold">Acesso Negado</h1>
            <p className="text-muted-foreground mt-2">
              Você não tem permissão para acessar o painel administrativo.
            </p>
          </div>
          <Button variant="outline" size="lg" asChild className="w-full">
            <a href="/">Voltar para Home</a>
          </Button>
        </div>
      </div>
    );
  }

  // Se está autenticado e é admin, mostrar o painel
  const getPage = () => {
    if (location === "/admin" || location === "/admin/dashboard") {
      return <AdminDashboard />;
    }
    if (location === "/admin/projects") {
      return <AdminProjects />;
    }
    if (location === "/admin/skills") {
      return <AdminSkills />;
    }
    if (location === "/admin/links") {
      return <AdminLinks />;
    }
    return <AdminDashboard />;
  };

  return (
    <DashboardLayout>
      {getPage()}
    </DashboardLayout>
  );
}

