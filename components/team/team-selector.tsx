"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import type { Team } from "@/lib/types/pokemon";

interface TeamSelectorProps {
  teams: Team[];
  activeTeamId: string | null;
  onSelectTeam: (teamId: string) => void;
  onCreateTeam: (name: string) => void;
  onRenameTeam: (teamId: string, newName: string) => void;
  onDeleteTeam: (teamId: string) => void;
}

export function TeamSelector({
  teams,
  activeTeamId,
  onSelectTeam,
  onCreateTeam,
  onRenameTeam,
  onDeleteTeam,
}: TeamSelectorProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [newTeamName, setNewTeamName] = useState("");
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");
  const [deleteTeamId, setDeleteTeamId] = useState<string | null>(null);

  const handleCreateTeam = () => {
    if (newTeamName.trim()) {
      onCreateTeam(newTeamName.trim());
      setNewTeamName("");
      setIsCreating(false);
    }
  };

  const handleRenameTeam = () => {
    if (editingTeamId && editingName.trim()) {
      onRenameTeam(editingTeamId, editingName.trim());
      setEditingTeamId(null);
      setEditingName("");
    }
  };

  const handleDeleteTeam = () => {
    if (deleteTeamId) {
      onDeleteTeam(deleteTeamId);
      setDeleteTeamId(null);
    }
  };

  const startEditing = (teamId: string, currentName: string) => {
    setEditingTeamId(teamId);
    setEditingName(currentName);
  };

  const cancelEditing = () => {
    setEditingTeamId(null);
    setEditingName("");
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Select value={activeTeamId || undefined} onValueChange={onSelectTeam}>
          <SelectTrigger className="flex-1">
            <SelectValue placeholder="Select a team" />
          </SelectTrigger>
          <SelectContent>
            {teams.map((team) => (
              <SelectItem key={team.id} value={team.id}>
                {team.name} ({team.pokemon.length}/6)
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          size="icon"
          variant="outline"
          onClick={() => setIsCreating(true)}
          title="Create new team"
        >
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {isCreating && (
        <div className="flex items-center gap-2 p-2 border rounded-lg bg-card">
          <Input
            placeholder="Team name..."
            value={newTeamName}
            onChange={(e) => setNewTeamName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreateTeam();
              if (e.key === "Escape") setIsCreating(false);
            }}
            autoFocus
          />
          <Button size="icon" variant="ghost" onClick={handleCreateTeam}>
            <Check className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => setIsCreating(false)}
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      {activeTeamId && (
        <div className="flex items-center gap-2">
          {editingTeamId === activeTeamId ? (
            <div className="flex items-center gap-2 flex-1">
              <Input
                value={editingName}
                onChange={(e) => setEditingName(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleRenameTeam();
                  if (e.key === "Escape") cancelEditing();
                }}
                autoFocus
              />
              <Button size="icon" variant="ghost" onClick={handleRenameTeam}>
                <Check className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" onClick={cancelEditing}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ) : (
            <>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const team = teams.find((t) => t.id === activeTeamId);
                  if (team) startEditing(team.id, team.name);
                }}
                className="flex-1"
              >
                <Pencil className="h-3 w-3 mr-2" />
                Rename
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setDeleteTeamId(activeTeamId)}
                disabled={teams.length === 1}
                className="flex-1"
              >
                <Trash2 className="h-3 w-3 mr-2" />
                Delete
              </Button>
            </>
          )}
        </div>
      )}

      <AlertDialog open={!!deleteTeamId} onOpenChange={(open) => !open && setDeleteTeamId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Team</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this team? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteTeam}>
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}