import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { trpc } from "@/lib/trpc";
import { Plus, Trash2, Edit2, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export default function AdminProjects() {
  const utils = trpc.useUtils();
  const { data: projects = [], isLoading } = trpc.portfolio.projects.useQuery();
  const createMutation = trpc.portfolio.createProject.useMutation();
  const updateMutation = trpc.portfolio.updateProject.useMutation();
  const deleteMutation = trpc.portfolio.deleteProject.useMutation();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    imageUrl: "",
    projectUrl: "",
    technologies: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          title: formData.title,
          description: formData.description,
          imageUrl: formData.imageUrl || undefined,
          projectUrl: formData.projectUrl || undefined,
          technologies: formData.technologies ? JSON.stringify(formData.technologies.split(",").map(t => t.trim())) : undefined,
          order: undefined,
        });
        toast.success("Projeto atualizado com sucesso!");
      } else {
        await createMutation.mutateAsync({
          title: formData.title,
          description: formData.description,
          imageUrl: formData.imageUrl || undefined,
          projectUrl: formData.projectUrl || undefined,
          technologies: formData.technologies ? JSON.stringify(formData.technologies.split(",").map(t => t.trim())) : undefined,
          order: 0,
        });
        toast.success("Projeto criado com sucesso!");
      }
      await utils.portfolio.projects.invalidate();
      setFormData({ title: "", description: "", imageUrl: "", projectUrl: "", technologies: "" });
      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      toast.error("Erro ao salvar projeto");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este projeto?")) {
      try {
        await deleteMutation.mutateAsync(id);
        await utils.portfolio.projects.invalidate();
        toast.success("Projeto deletado com sucesso!");
      } catch (error) {
        toast.error("Erro ao deletar projeto");
      }
    }
  };

  const handleEdit = (project: typeof projects[0]) => {
    setFormData({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl || "",
      projectUrl: project.projectUrl || "",
      technologies: project.technologies ? JSON.parse(project.technologies).join(", ") : "",
    });
    setEditingId(project.id);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projetos</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie todos os seus projetos aqui
          </p>
        </div>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ title: "", description: "", imageUrl: "", projectUrl: "", technologies: "" }); }} className="gap-2">
          <Plus className="h-4 w-4" />
          Novo Projeto
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Editar Projeto" : "Novo Projeto"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Título *</label>
                <Input
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Título do projeto"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Descrição *</label>
                <Textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descrição do projeto"
                  required
                  rows={4}
                />
              </div>
              <div>
                <label className="text-sm font-medium">URL da Imagem</label>
                <Input
                  value={formData.imageUrl}
                  onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  placeholder="https://exemplo.com/imagem.jpg"
                  type="url"
                />
              </div>
              <div>
                <label className="text-sm font-medium">URL do Projeto</label>
                <Input
                  value={formData.projectUrl}
                  onChange={(e) => setFormData({ ...formData, projectUrl: e.target.value })}
                  placeholder="https://meu-projeto.com"
                  type="url"
                />
              </div>
              <div>
                <label className="text-sm font-medium">Tecnologias (separadas por vírgula)</label>
                <Input
                  value={formData.technologies}
                  onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                  placeholder="React, Node.js, TypeScript"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                  {editingId ? "Atualizar" : "Criar"} Projeto
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ title: "", description: "", imageUrl: "", projectUrl: "", technologies: "" });
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {isLoading ? (
          <p className="text-muted-foreground">Carregando projetos...</p>
        ) : projects.length > 0 ? (
          projects.map((project) => (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <h3 className="font-semibold text-lg">{project.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                    {project.technologies && (
                      <div className="flex flex-wrap gap-2 pt-2">
                        {JSON.parse(project.technologies).map((tech: string) => (
                          <Badge key={tech} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {project.projectUrl && (
                      <Button variant="ghost" size="sm" asChild>
                        <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEdit(project)}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(project.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">Nenhum projeto adicionado ainda.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

