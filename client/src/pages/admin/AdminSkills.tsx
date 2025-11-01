import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { toast } from "sonner";

export default function AdminSkills() {
  const utils = trpc.useUtils();
  const { data: skills = [], isLoading } = trpc.portfolio.skills.useQuery();
  const createMutation = trpc.portfolio.createSkill.useMutation();
  const updateMutation = trpc.portfolio.updateSkill.useMutation();
  const deleteMutation = trpc.portfolio.deleteSkill.useMutation();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    level: 50,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await updateMutation.mutateAsync({
          id: editingId,
          name: formData.name,
          category: formData.category,
          level: formData.level,
          order: undefined,
        });
        toast.success("Skill atualizada com sucesso!");
      } else {
        await createMutation.mutateAsync({
          name: formData.name,
          category: formData.category,
          level: formData.level,
          order: 0,
        });
        toast.success("Skill criada com sucesso!");
      }
      await utils.portfolio.skills.invalidate();
      setFormData({ name: "", category: "", level: 50 });
      setShowForm(false);
      setEditingId(null);
    } catch (error) {
      toast.error("Erro ao salvar skill");
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm("Tem certeza que deseja deletar esta skill?")) {
      try {
        await deleteMutation.mutateAsync(id);
        await utils.portfolio.skills.invalidate();
        toast.success("Skill deletada com sucesso!");
      } catch (error) {
        toast.error("Erro ao deletar skill");
      }
    }
  };

  const handleEdit = (skill: typeof skills[0]) => {
    setFormData({
      name: skill.name,
      category: skill.category,
      level: skill.level,
    });
    setEditingId(skill.id);
    setShowForm(true);
  };

  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Skills</h1>
          <p className="text-muted-foreground mt-2">
            Gerencie suas tecnologias e competências
          </p>
        </div>
        <Button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ name: "", category: "", level: 50 }); }} className="gap-2">
          <Plus className="h-4 w-4" />
          Nova Skill
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingId ? "Editar Skill" : "Nova Skill"}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Nome da Skill *</label>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: React, Node.js, TypeScript"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Categoria *</label>
                <Input
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  placeholder="Ex: Frontend, Backend, DevOps"
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium">Nível de Proficiência ({formData.level}%)</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" disabled={createMutation.isPending || updateMutation.isPending}>
                  {editingId ? "Atualizar" : "Criar"} Skill
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                    setFormData({ name: "", category: "", level: 50 });
                  }}
                >
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="space-y-6">
        {isLoading ? (
          <p className="text-muted-foreground">Carregando skills...</p>
        ) : Object.entries(skillsByCategory).length > 0 ? (
          Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category}>
              <h2 className="text-lg font-semibold mb-4">{category}</h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {categorySkills.map((skill) => (
                  <Card key={skill.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="pt-6">
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold">{skill.name}</h3>
                            <p className="text-sm text-muted-foreground">{skill.level}% proficiência</p>
                          </div>
                          <div className="flex gap-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleEdit(skill)}
                            >
                              <Edit2 className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDelete(skill.id)}
                              className="text-destructive hover:text-destructive"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-primary to-accent"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))
        ) : (
          <Card>
            <CardContent className="pt-6 text-center">
              <p className="text-muted-foreground">Nenhuma skill adicionada ainda.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

