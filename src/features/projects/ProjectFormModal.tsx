import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { FRAMEWORKS } from "@/constants";
import { projectSchema, type ProjectFormValues } from "@/lib/schemas";
import { PROJECT_SIZES, type ProjectInput } from "@/services/projectService";
import { useProjectStore } from "@/stores/projectStore";
import { useUIStore } from "@/stores/uiStore";
import type { Framework, Project } from "@/types";

interface Props {
  open: boolean;
  onClose: () => void;
  /** When provided the modal edits this project, otherwise it creates a new one. */
  project?: Project | null;
  onCreated?: (project: Project) => void;
}

const EMPTY: ProjectFormValues = { name: "", description: "", framework: "React", language: "TypeScript", repository: "", tags: "", size: "medium" };

const toInput = (v: ProjectFormValues): ProjectInput => ({
  name: v.name,
  description: v.description,
  framework: v.framework as Framework,
  language: v.language,
  repository: v.repository,
  tags: v.tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean).slice(0, 5),
});

export function ProjectFormModal({ open, onClose, project, onCreated }: Props) {
  const addProject = useProjectStore((s) => s.addProject);
  const updateProject = useProjectStore((s) => s.updateProject);
  const notify = useUIStore((s) => s.notify);
  const editing = !!project;
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProjectFormValues>({ resolver: zodResolver(projectSchema), defaultValues: EMPTY });

  useEffect(() => {
    if (!open) return;
    reset(
      project
        ? { name: project.name, description: project.description, framework: project.framework, language: project.language, repository: project.repository, tags: project.tags.join(", "), size: "medium" }
        : EMPTY
    );
  }, [open, project, reset]);

  const submit = async (values: ProjectFormValues) => {
    const input = toInput(values);
    if (project) {
      updateProject(project.id, input);
      toast.success("Project updated");
    } else {
      await new Promise((r) => setTimeout(r, 700)); // simulated dependency scan
      const created = addProject(input, values.size);
      notify({ title: "Project created", body: `${created.name}: scanned ${created.files.length} files and ${created.edges.length} dependencies.`, tone: "success" });
      toast.success(`${created.name} created`, { description: `Scanned ${created.files.length} files · ${created.edges.length} dependencies` });
      onCreated?.(created);
    }
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title={editing ? "Edit project" : "Create project"} description={editing ? "Update project details." : "A simulated scan generates a dependency graph for the new project."}>
      <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
        <Input id="p-name" label="Project name" placeholder="Acme Dashboard" error={errors.name?.message} {...register("name")} />
        <Textarea id="p-desc" label="Description" placeholder="What does this codebase do?" error={errors.description?.message} {...register("description")} />
        <div className="grid grid-cols-2 gap-3">
          <Select id="p-fw" label="Framework" {...register("framework")}>
            {FRAMEWORKS.map((f) => <option key={f}>{f}</option>)}
          </Select>
          <Select id="p-lang" label="Language" {...register("language")}>
            <option>TypeScript</option>
            <option>JavaScript</option>
          </Select>
        </div>
        <Input id="p-repo" label="Repository" placeholder="github.com/acme/dashboard" error={errors.repository?.message} {...register("repository")} />
        <Input id="p-tags" label="Tags" placeholder="frontend, internal" hint="Comma separated, up to 5" error={errors.tags?.message} {...register("tags")} />
        {!editing && (
          <Select id="p-size" label="Simulated project size" {...register("size")}>
            {Object.entries(PROJECT_SIZES).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </Select>
        )}
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="ghost" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={isSubmitting}>{editing ? "Save changes" : "Create & scan"}</Button>
        </div>
      </form>
    </Modal>
  );
}
