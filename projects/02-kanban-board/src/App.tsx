import { useEffect, useMemo, useState } from "react";
import type { ComponentType } from "react";
import type { FormEvent } from "react";
import { Plus, Search, Trash2, Pencil, X, LayoutGrid, ListTodo, CalendarDays, CheckCircle2, Circle, Clock3 } from "lucide-react";

type ColumnId = "todo" | "progress" | "done";
type Task = { id: string; title: string; description: string; priority: "Low" | "Medium" | "High"; dueDate: string; column: ColumnId; createdAt: number };
const columns: { id: ColumnId; title: string; color: string }[] = [
  { id: "todo", title: "To do", color: "blue" },
  { id: "progress", title: "In progress", color: "amber" },
  { id: "done", title: "Done", color: "green" }
];
const KEY = "flowboard.tasks.v1";
const blank = { title: "", description: "", priority: "Medium" as Task["priority"], dueDate: "", column: "todo" as ColumnId };
function loadTasks(): Task[] {
  try { const value: unknown = JSON.parse(localStorage.getItem(KEY) || "[]"); return Array.isArray(value) ? value as Task[] : []; }
  catch { return []; }
}
export default function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | Task["priority"]>("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState<string | null>(null);
  const [form, setForm] = useState(blank);
  const [error, setError] = useState("");
  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(tasks)); }, [tasks]);
  const filtered = useMemo(() => tasks.filter(task =>
    (filter === "All" || task.priority === filter) &&
    (task.title + " " + task.description).toLowerCase().includes(search.toLowerCase())
  ), [tasks, filter, search]);
  function openNew() { setEditing(null); setForm(blank); setError(""); setModal(true); }
  function openEdit(task: Task) { setEditing(task.id); setForm({ title: task.title, description: task.description, priority: task.priority, dueDate: task.dueDate, column: task.column }); setError(""); setModal(true); }
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.title.trim()) { setError("Please enter a task title."); return; }
    if (editing) setTasks(old => old.map(task => task.id === editing ? { ...task, ...form, title: form.title.trim() } : task));
    else setTasks(old => [{ ...form, title: form.title.trim(), id: crypto.randomUUID(), createdAt: Date.now() }, ...old]);
    setModal(false);
  }
  function move(id: string, column: ColumnId) { setTasks(old => old.map(task => task.id === id ? { ...task, column } : task)); }
  function remove(id: string) { if (window.confirm("Delete this task?")) setTasks(old => old.filter(task => task.id !== id)); }
  const total = tasks.length;
  const completed = tasks.filter(task => task.column === "done").length;
  return <div className="app">
    <aside className="sidebar">
      <a className="brand" href="#"><span className="brand-mark"><LayoutGrid size={19}/></span>flowboard</a>
      <p className="nav-caption">WORKSPACE</p>
      <div className="nav active"><ListTodo size={17}/> My board</div>
      <div className="side-summary"><span>BOARD SUMMARY</span><strong>{total} tasks</strong><small>{completed} completed</small><div className="progress-track"><i style={{ width: total ? (completed / total * 100) + "%" : "0%" }}/></div></div>
      <div className="sidebar-foot">A little progress every day.</div>
    </aside>
    <main className="main">
      <header className="topbar"><div><span className="eyebrow">PERSONAL WORKSPACE</span><h1>My task board</h1><p>Plan your work. Focus on what matters. Make progress.</p></div><button className="primary" onClick={openNew}><Plus size={17}/> Add task</button></header>
      <section className="toolbar"><label className="search"><Search size={16}/><input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search tasks..."/></label><select value={filter} onChange={event => setFilter(event.target.value as typeof filter)}><option>All</option><option>High</option><option>Medium</option><option>Low</option></select><div className="task-count"><CheckCircle2 size={15}/>{completed} of {total} completed</div></section>
      <section className="board">{columns.map(column => {
        const items = filtered.filter(task => task.column === column.id);
        return <div className="lane" key={column.id}><div className="lane-head"><div><i className={"dot " + column.color}/><h2>{column.title}</h2><span className="count">{items.length}</span></div><button aria-label={"Add task to " + column.title} onClick={() => { setForm({ ...blank, column: column.id }); setEditing(null); setModal(true); }}><Plus size={17}/></button></div>
          <div className="cards">{items.map(task => <article className="task-card" key={task.id}><div className="card-top"><span className={"priority " + task.priority.toLowerCase()}>{task.priority}</span><div className="card-actions"><button aria-label="Edit task" onClick={() => openEdit(task)}><Pencil size={14}/></button><button aria-label="Delete task" onClick={() => remove(task.id)}><Trash2 size={14}/></button></div></div><h3>{task.title}</h3>{task.description && <p>{task.description}</p>}{task.dueDate && <div className="due"><CalendarDays size={13}/>{task.dueDate}</div>}<div className="card-bottom"><span>{column.id === "done" ? <CheckCircle2 size={14}/> : column.id === "progress" ? <Clock3 size={14}/> : <Circle size={14}/>} {column.title}</span><select aria-label="Move task" value={task.column} onChange={event => move(task.id, event.target.value as ColumnId)}><option value="todo">To do</option><option value="progress">In progress</option><option value="done">Done</option></select></div></article>)}
          {items.length === 0 && <div className="lane-empty">No tasks here yet.</div>}</div></div>;
      })}</section>
      {filtered.length === 0 && tasks.length > 0 && <p className="no-results">No tasks match your search or priority filter.</p>}
      <footer>Flowboard <span>·</span> Keep moving, one task at a time.</footer>
    </main>
    {modal && <div className="backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setModal(false); }}><section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-head"><div><span className="eyebrow">TASK DETAILS</span><h2 id="modal-title">{editing ? "Edit task" : "Create a task"}</h2></div><button className="close" onClick={() => setModal(false)} aria-label="Close"><X/></button></div><form onSubmit={save}><label>Task title *<input autoFocus value={form.title} onChange={event => setForm({ ...form, title: event.target.value })} placeholder="What needs to get done?"/></label><label>Description<textarea rows={3} value={form.description} onChange={event => setForm({ ...form, description: event.target.value })} placeholder="Add a few details..."/></label><div className="form-row"><label>Priority<select value={form.priority} onChange={event => setForm({ ...form, priority: event.target.value as Task["priority"] })}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Due date<input type="date" value={form.dueDate} onChange={event => setForm({ ...form, dueDate: event.target.value })}/></label></div><label>Workflow stage<select value={form.column} onChange={event => setForm({ ...form, column: event.target.value as ColumnId })}><option value="todo">To do</option><option value="progress">In progress</option><option value="done">Done</option></select></label>{error && <p className="error">{error}</p>}<div className="modal-actions"><button type="button" className="secondary" onClick={() => setModal(false)}>Cancel</button><button className="primary" type="submit">{editing ? "Save changes" : "Create task"}</button></div></form></section></div>}
  </div>;
}