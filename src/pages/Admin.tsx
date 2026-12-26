import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Loader2, Mail, Shield, Users } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";

type Profile = Tables<"profiles">;
type UserRole = Tables<"user_roles">;

interface MessageRecu {
  id: string;
  nom: string;
  email: string;
  telephone: string;
  titre: string;
  message: string | null;
  created_at: string;
}

interface UserWithRoles extends Profile {
  roles: UserRole[];
}

const Admin = () => {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [users, setUsers] = useState<UserWithRoles[]>([]);
  const [messages, setMessages] = useState<MessageRecu[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    checkAdminStatus();
  }, []);

  const checkAdminStatus = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/auth");
        return;
      }

      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", user.id);

      const hasAdminRole = roles?.some(r => r.role === "admin") ?? false;
      setIsAdmin(hasAdminRole);

      if (hasAdminRole) {
        await Promise.all([loadUsers(), loadMessages()]);
      } else {
        toast({
          title: "Accès refusé",
          description: "Vous n'avez pas les droits d'administration.",
          variant: "destructive",
        });
        navigate("/");
      }
    } catch (error) {
      console.error("Erreur:", error);
      setIsAdmin(false);
    } finally {
      setLoading(false);
    }
  };

  const loadUsers = async () => {
    try {
      const { data: profiles, error: profilesError } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: false });

      if (profilesError) throw profilesError;

      const { data: roles, error: rolesError } = await supabase
        .from("user_roles")
        .select("*");

      if (rolesError) throw rolesError;

      const usersWithRoles: UserWithRoles[] = (profiles || []).map(profile => ({
        ...profile,
        roles: roles?.filter(r => r.user_id === profile.user_id) || [],
      }));

      setUsers(usersWithRoles);
    } catch (error) {
      console.error("Erreur lors du chargement:", error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les utilisateurs.",
        variant: "destructive",
      });
    }
  };

  const loadMessages = async () => {
    const [contacts, demandes] = await Promise.all([
      supabase.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(100),
      supabase.from("demandes_visite_mission").select("*").order("created_at", { ascending: false }).limit(100),
    ]);

    if (contacts.error || demandes.error) {
      console.error("Erreur lors du chargement:", contacts.error ?? demandes.error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les messages.",
        variant: "destructive",
      });
    }

    setMessages(
      [
        ...(contacts.data ?? []).map((m) => ({ ...m, titre: m.sujet })),
        ...(demandes.data ?? []).map((d) => ({
          ...d,
          titre: d.type_demande === "visite" ? "Demande de visite" : "Participation aux missions",
        })),
      ].sort((a, b) => b.created_at.localeCompare(a.created_at)),
    );
  };

  const addRole = async (userId: string, role: "admin" | "moderator" | "user") => {
    try {
      const { error } = await supabase
        .from("user_roles")
        .insert({ user_id: userId, role });

      if (error) throw error;

      toast({
        title: "Rôle ajouté",
        description: `Le rôle ${role} a été ajouté avec succès.`,
      });

      await loadUsers();
    } catch (error) {
      console.error("Erreur:", error);
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter le rôle.",
        variant: "destructive",
      });
    }
  };

  const removeRole = async (roleId: string) => {
    try {
      const { error } = await supabase
        .from("user_roles")
        .delete()
        .eq("id", roleId);

      if (error) throw error;

      toast({
        title: "Rôle retiré",
        description: "Le rôle a été retiré avec succès.",
      });

      await loadUsers();
    } catch (error) {
      console.error("Erreur:", error);
      toast({
        title: "Erreur",
        description: "Impossible de retirer le rôle.",
        variant: "destructive",
      });
    }
  };

  const getRoleBadgeVariant = (role: string) => {
    switch (role) {
      case "admin":
        return "destructive";
      case "moderator":
        return "default";
      default:
        return "secondary";
    }
  };

  if (loading || isAdmin === null) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAdmin) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex items-center gap-3 mb-8">
          <Shield className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Administration</h1>
            <p className="text-muted-foreground">Lisez les messages reçus et gérez les utilisateurs</p>
          </div>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Messages reçus ({messages.length})
            </CardTitle>
            <CardDescription>Formulaire de contact, demandes de visite et de mission</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {messages.map((m) => (
              <div key={m.id} className="rounded-md border border-border p-4">
                <div className="flex flex-wrap justify-between gap-2">
                  <p className="font-medium">{m.titre}</p>
                  <p className="text-sm text-muted-foreground">{new Date(m.created_at).toLocaleString("fr-FR")}</p>
                </div>
                <p className="text-sm text-muted-foreground break-words">
                  {m.nom} · {m.telephone} · {m.email}
                </p>
                {m.message && <p className="mt-2 whitespace-pre-wrap break-words">{m.message}</p>}
              </div>
            ))}
            {messages.length === 0 && (
              <p className="text-center py-8 text-muted-foreground">Aucun message pour le moment</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Utilisateurs ({users.length})
            </CardTitle>
            <CardDescription>
              Liste de tous les utilisateurs inscrits et leurs rôles
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {users.map((user) => (
                <Card key={user.id} className="border-border">
                  <CardContent className="pt-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div className="flex-1">
                        <p className="font-medium">{user.email || "Email non disponible"}</p>
                        <p className="text-sm text-muted-foreground">
                          ID: {user.user_id}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {user.roles.length > 0 ? (
                            user.roles.map((role) => (
                              <Badge
                                key={role.id}
                                variant={getRoleBadgeVariant(role.role)}
                                className="cursor-pointer"
                                onClick={() => removeRole(role.id)}
                              >
                                {role.role} ✕
                              </Badge>
                            ))
                          ) : (
                            <Badge variant="outline">Aucun rôle</Badge>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Select onValueChange={(value) => addRole(user.user_id, value as any)}>
                          <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Ajouter un rôle" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="moderator">Moderator</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {users.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  Aucun utilisateur trouvé
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6 border-accent/20 bg-accent/5">
          <CardHeader>
            <CardTitle className="text-lg">Note importante</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Les rôles sont protégés par les politiques RLS de Supabase. 
              Pour créer le premier administrateur, exécutez cette requête SQL dans Supabase :
            </p>
            <code className="block mt-2 p-3 bg-muted rounded-md text-xs">
              INSERT INTO user_roles (user_id, role) VALUES ('votre-user-id', 'admin');
            </code>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Admin;
