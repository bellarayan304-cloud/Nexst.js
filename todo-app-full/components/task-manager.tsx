 "use client";

import { useCallback, useEffect, useState } from "react";

type Task = {
  id: string;
  title: string;
  description: string | null;
  status: "TODO" | "IN_PROGRESS" | "DONE";
};

export default function TaskManager() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [goal, setGoal] = useState("");
  const [suggestions, setSuggestions] = useState("");

  const loadTasks = useCallback(async () => {
    const response = await fetch("/api/tasks");
    if (response.ok) setTasks(await response.json());
    else setError("Could not load tasks. Please sign in again.");
    setLoading(false);
  }, []);

  useEffect(() => { void loadTasks(); }, [loadTasks]);

  async function addTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description }),
    });
    const data = await response.json();
    if (!response.ok) setError(data.error || "Could not create task.");
    else {
      setTasks((current) => [data, ...current]);
      setTitle("");
      setDescription("");
    }
    setBusy(false);
  }

  async function updateTask(task: Task, status: Task["status"]) {
    const response = await fetch(`/api/tasks/${task.id}`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (response.ok) {
      const updated = await response.json();
      setTasks((current) => current.map((item) => item.id === task.id ? updated : item));
    } else setError("Could not update task.");
  }

  async function deleteTask(id: string) {
    const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (response.ok) setTasks((current) => current.filter((task) => task.id !== id));
    else setError("Could not delete task.");
  }

  async function getSuggestions(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const response = await fetch("/api/ai/suggest", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ goal }),
    });
    const data = await response.json();
    if (!response.ok) setError(data.error || "AI suggestions unavailable.");
    else setSuggestions(data.suggestions);
  }

  if (loading) return <p className="text-slate-500">Loading tasks...</p>;

  return (
    <div className="space-y-8">
      <form onSubmit={addTask} className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">Add a task</h2>
        <input value={title} onChange={(e) => setTitle(e.target.value)} required maxLength={200}
          placeholder="What do you need to do?" className="mt-4 w-full rounded-lg border border-slate-300 px-4 py-3" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)" rows={2} className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-3" />
        <button disabled={busy} className="mt-3 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-50">
          {busy ? "Adding..." : "Add task"}
        </button>
      </form>

      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">My tasks ({tasks.length})</h2>
        {tasks.length === 0 ? <p className="mt-5 text-slate-500">No tasks yet. Add your first task above.</p> : (
          <ul className="mt-4 divide-y divide-slate-100">
            {tasks.map((task) => (
              <li key={task.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className={`font-medium ${task.status === "DONE" ? "text-slate-400 line-through" : "text-slate-900"}`}>{task.title}</p>
                  {task.description && <p className="mt-1 text-sm text-slate-500">{task.description}</p>}
                  <p className="mt-1 text-xs text-slate-500">{task.status.replace("_", " ")}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <select aria-label={`Change status for ${task.title}`} value={task.status}
                    onChange={(e) => void updateTask(task, e.target.value as Task["status"])}
                    className="rounded-lg border border-slate-300 px-2 py-2 text-sm">
                    <option value="TODO">To do</option><option value="IN_PROGRESS">In progress</option><option value="DONE">Done</option>
                  </select>
                  <button onClick={() => void deleteTask(task.id)} className="rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50">Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="text-xl font-semibold">AI task suggestions (optional)</h2>
        <p className="mt-1 text-sm text-slate-500">Describe a goal and get a short list of suggested tasks.</p>
        <form onSubmit={getSuggestions} className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input value={goal} onChange={(e) => setGoal(e.target.value)} required placeholder="e.g. Prepare for my exams"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 px-4 py-3" />
          <button className="rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white">Suggest tasks</button>
        </form>
        {suggestions && <pre className="mt-4 whitespace-pre-wrap rounded-lg bg-slate-50 p-4 text-sm">{suggestions}</pre>}
      </section>
    </div>
  );
}