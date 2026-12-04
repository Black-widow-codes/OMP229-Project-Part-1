import { useCallback, useEffect, useState } from "react";
import {
  Plus, Pencil, Trash2, CheckCircle2,
  Clock3, ListTodo, X
} from "lucide-react";
import "./Tasks.css";

const emptyForm = {
  title: "",
  description: "",
  status: "pending",
  dueDate: ""
};

async function taskRequest(path = "", options = {}) {
  const token = sessionStorage.getItem("mytask_token");

  let response;
  try {
    response = await fetch(`/api/tasks${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error("Unable to connect to the MyTask server.");
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Task request failed.");
  }

  return data;
}

function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await taskRequest();
      setTasks(data.tasks);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
  
    taskRequest()
      .then((data) => {
        if (!cancelled) {
          setTasks(data.tasks);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
  
    return () => {
      cancelled = true;
    };
  }, []);

  function openCreate() {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
    setError("");
    setNotice("");
  }

  function openEdit(task) {
    setForm({
      title: task.title,
      description: task.description || "",
      status: task.status,
      dueDate: task.dueDate
        ? new Date(task.dueDate).toISOString().slice(0, 10)
        : ""
    });
    setEditingId(task._id);
    setShowForm(true);
    setError("");
    setNotice("");
  }

  function closeForm() {
    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  }

  async function saveTask(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      status: form.status,
      dueDate: form.dueDate || null
    };

    try {
      await taskRequest(editingId ? `/${editingId}` : "", {
        method: editingId ? "PUT" : "POST",
        body: JSON.stringify(payload)
      });

      closeForm();
      setNotice(editingId ? "Task updated successfully." : "Task created successfully.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;

    try {
      setError("");
      setNotice("");
      await taskRequest(`/${task._id}`, { method: "DELETE" });
      setNotice("Task deleted successfully.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function changeStatus(task, status) {
    try {
      setError("");
      setNotice("");
      await taskRequest(`/${task._id}`, {
        method: "PUT",
        body: JSON.stringify({ status })
      });
      setNotice("Task status updated.");
      await loadTasks();
    } catch (err) {
      setError(err.message);
    }
  }

  const completed = tasks.filter(t => t.status === "completed").length;
  const inProgress = tasks.filter(t => t.status === "in-progress").length;
  const pending = tasks.filter(t => t.status === "pending").length;

  return (
    <div className="tasks-page">
      <div className="tasks-heading">
        <div>
          <h1>My Tasks</h1>
          <p>Plan, organize, and track your daily work.</p>
        </div>
        <button className="primary-btn" onClick={openCreate}>
          <Plus size={18} /> New Task
        </button>
      </div>

      <div className="task-stats">
        <div className="stat-card">
          <ListTodo />
          <div><strong>{tasks.length}</strong><span>Total Tasks</span></div>
        </div>
        <div className="stat-card">
          <Clock3 />
          <div><strong>{pending}</strong><span>Pending</span></div>
        </div>
        <div className="stat-card">
          <Pencil />
          <div><strong>{inProgress}</strong><span>In Progress</span></div>
        </div>
        <div className="stat-card">
          <CheckCircle2 />
          <div><strong>{completed}</strong><span>Completed</span></div>
        </div>
      </div>

      {error && <p role="alert" className="task-error">{error}</p>}
      {notice && <p role="status" className="task-notice">{notice}</p>}

      {showForm && (
        <div className="task-form-card">
          <div className="form-heading">
            <h2>{editingId ? "Edit Task" : "Create New Task"}</h2>
            <button className="icon-btn" onClick={closeForm} aria-label="Close form">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={saveTask} className="task-form">
            <label htmlFor="task-title">Task Title</label>
            <input
              id="task-title"
              required
              maxLength={150}
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Enter task title"
            />

            <label htmlFor="task-description">Description</label>
            <textarea
              id="task-description"
              rows="3"
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Describe your task"
            />

            <div className="form-row">
              <div>
                <label htmlFor="task-status">Status</label>
                <select
                  id="task-status"
                  value={form.status}
                  onChange={e => setForm({ ...form, status: e.target.value })}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div>
                <label htmlFor="task-due">Due Date</label>
                <input
                  id="task-due"
                  type="date"
                  value={form.dueDate}
                  onChange={e => setForm({ ...form, dueDate: e.target.value })}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="secondary-btn" onClick={closeForm}>
                Cancel
              </button>
              <button className="primary-btn" disabled={saving}>
                {saving ? "Saving..." : editingId ? "Save Changes" : "Create Task"}
              </button>
            </div>
          </form>
        </div>
      )}

      {loading ? (
        <p>Loading your tasks...</p>
      ) : tasks.length === 0 ? (
        <div className="empty-tasks">
          <ListTodo size={42} />
          <h2>No tasks yet</h2>
          <p>Create your first task to get started.</p>
          <button className="primary-btn" onClick={openCreate}>
            <Plus size={18} /> Create Task
          </button>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map(task => (
            <article className="task-card" key={task._id}>
              <div className="task-card-top">
                <h2>{task.title}</h2>
                <span className={`status-badge ${task.status}`}>
                  {task.status === "in-progress"
                    ? "In Progress"
                    : task.status === "completed" ? "Completed" : "Pending"}
                </span>
              </div>

              {task.description && <p>{task.description}</p>}

              <div className="task-card-bottom">
                <div className="task-meta">
                  <span>
                    Due: {task.dueDate
                      ? task.dueDate.slice(0, 10)
                      : "No deadline"}
                  </span>
                  <select
                    aria-label={`Change status for ${task.title}`}
                    value={task.status}
                    onChange={e => changeStatus(task, e.target.value)}
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="task-actions">
                  <button className="secondary-btn" onClick={() => openEdit(task)}>
                    <Pencil size={16} /> Edit
                  </button>
                  <button className="delete-btn" onClick={() => deleteTask(task)}>
                    <Trash2 size={16} /> Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Tasks;
