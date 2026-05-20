import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { createProject, fetchProjects } from '../api/projects.api';
import { fetchUsers } from '../api/users.api';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton } from '../components/ui/Skeleton';
import { IconFolder, IconPlus } from '../components/icons/Icons';
import { getApiErrorMessage } from '../lib/apiError';
import { ROUTES } from '../constants/routes';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ name: '', description: '', memberIds: [] });

  useEffect(() => {
    (async () => {
      try {
        const [p, u] = await Promise.all([fetchProjects(), fetchUsers()]);
        setProjects(p);
        setUsers(u);
      } catch (err) {
        toast.error(getApiErrorMessage(err));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const project = await createProject({
        name: form.name.trim(),
        description: form.description.trim(),
        memberIds: form.memberIds,
      });
      setProjects((prev) => [project, ...prev]);
      setModalOpen(false);
      setForm({ name: '', description: '', memberIds: [] });
      toast.success('Project created');
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }

  function toggleMember(id) {
    setForm((f) => ({
      ...f,
      memberIds: f.memberIds.includes(id)
        ? f.memberIds.filter((m) => m !== id)
        : [...f.memberIds, id],
    }));
  }

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle="Create workspaces and assign team members."
        actions={
          <Button onClick={() => setModalOpen(true)}>
            <IconPlus className="h-4 w-4" />
            New project
          </Button>
        }
      />

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="glass-panel p-6">
              <Skeleton className="mb-3 h-5 w-2/3" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      ) : projects.length === 0 ? (
        <EmptyState
          icon={IconFolder}
          title="No projects yet"
          description="Create your first project to start assigning tasks."
          action={
            <Button onClick={() => setModalOpen(true)}>
              <IconPlus className="h-4 w-4" />
              Create project
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project._id}
              to={ROUTES.projectDetail(project._id)}
              className="glass-panel group block p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-content group-hover:text-accent">
                  {project.name}
                </h3>
                <span className="rounded-full bg-surface-muted px-2 py-0.5 text-[10px] font-bold uppercase text-content-faint">
                  {project.status}
                </span>
              </div>
              <p className="line-clamp-2 text-sm text-content-muted">
                {project.description || 'No description'}
              </p>
              <p className="mt-4 text-xs text-content-faint">
                {(project.members?.length ?? 0) + 1} team members
              </p>
            </Link>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New project">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Name</label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm text-content focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-content">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm text-content focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-content">Members</label>
            <div className="max-h-40 space-y-2 overflow-y-auto rounded-xl border border-border p-3">
              {users
                .filter((u) => u.role === 'MEMBER')
                .map((u) => (
                  <label
                    key={u._id}
                    className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition hover:bg-surface-muted"
                  >
                    <input
                      type="checkbox"
                      checked={form.memberIds.includes(u._id)}
                      onChange={() => toggleMember(u._id)}
                      className="rounded border-border text-accent"
                    />
                    <span className="text-content">{u.name}</span>
                    <span className="text-content-faint">{u.email}</span>
                  </label>
                ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" loading={saving}>
              Create
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
