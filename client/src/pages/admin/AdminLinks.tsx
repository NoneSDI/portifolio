import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Plus, Trash2, Edit2, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export default function AdminLinks() {
  const utils = trpc.useUtils();
  const { data: links = [], isLoading } = trpc.portfolio.socialLinks.useQuery();
  const createMutation = trpc.portfolio.createSocialLink.useMutation();
  const updateMutation = trpc.portfolio.updateSocialLink.useMutation();
  const deleteMutation = trpc.portfolio.deleteSocialLink.useMutation();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    platform: "",
    url: "",
    icon: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          platform: formData.platform,
          url: formData.url,
          icon: formData.icon || undefined,
          order: undefined,
        });
        toast.success("Link atualizado com sucesso!");
      } else {
        await createMutation.mutateAsync({
          platform: formData.platform,
          url: formData.url,
          icon: formData.icon || undefined,
          order: 0,
        });
        toast.success("Link criado com sucesso!");
      }
      await utils.portfolio.socialLinks.invalidate();
      setFormData({ platform: "", url: "", icon: "" });
      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      toast.error("Erro ao salvar link");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar este link?")) {
      try {
        await deleteMutation.mutateAsync(id);
        await utils.portfolio.socialLinks.invalidate();
        toast.success("Link deletado com sucesso!");
      } catch (error) {
        toast.error("Erro ao deletar link");
      }
    }
  };

  const handleEdit = (link: typeof links[0]) => {
    setFormData({
      platform: link.platform,
      url: link.url,
      icon: link.icon || "",
    });
    setEditingId(link.id);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Links Sociais</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie seus links de redes sociais
          </p>
        </div>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ platform: "", url: "", icon: "" }); }} className="gap-2">
          <Plus className="h-4 w-4" />
          Novo Link
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Editar Link" : "Novo Link"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Plataforma *</label>
                <Input
                  value={formData.platform}
                  onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                  placeholder="Ex: github, linkedin, email, twitter"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">URL *</label>
                <Input
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://..."
                  type="url"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Ícone (opcional)</label>
                <Input
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="Nome do ícone lucide"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                  {editingId ? "Atualizar" : "Criar"} Link
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ platform: "", url: "", icon: "" });
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <p className="text-muted-foreground">Carregando links...</p>
        ) : links.length > 0 ? (
          links.map((link) => (
            <Card key={link.id} className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold capitalize">{link.platform}</h3>
                      <p className="text-sm text-muted-foreground truncate">{link.url}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        asChild
                      >
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleEdit(link)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDelete(link.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full">
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">Nenhum link adicionado ainda.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

