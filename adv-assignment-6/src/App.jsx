import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams
} from "react-router-dom";
import "./App.css";

function AppContent() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("All");
  const [loggedIn, setLoggedIn] = useState(true);

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), status: "Raised" }]);
  };

  const updateTask = (id, updatedTask) => {
    setTasks(tasks.map((task) =>
      task.id === id ? { ...task, ...updatedTask } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== Number(id)));
  };

  const toggleTask = (id) => {
    setTasks(tasks.map((task) =>
      task.id === Number(id)
        ? { ...task, status: task.status === "Closed" ? "Pending" : "Closed" }
        : task
    ));
  };

  const activeTasks = tasks.filter((task) => task.status !== "Closed");
  const completedTasks = tasks.filter((task) => task.status === "Closed");

  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h2>Task Manager</h2>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/tasks">Tasks</Link>
            <Link to="/add">Add Task</Link>
            <Link to="/completed">Completed</Link>
            <button onClick={() => setLoggedIn(!loggedIn)}>
              {loggedIn ? "Logout" : "Login"}
            </button>
          </nav>
        </header>

        {!loggedIn ? (
          <div className="login-box">
            <h2>You are logged out</h2>
            <button onClick={() => setLoggedIn(true)}>Login</button>
          </div>
        ) : (
          <Routes>
            <Route path="/" element={
              <Dashboard tasks={tasks} active={activeTasks.length}
                completed={completedTasks.length} />
            } />

            <Route path="/tasks" element={
              <TaskList tasks={tasks} filter={filter}
                setFilter={setFilter} deleteTask={deleteTask}
                toggleTask={toggleTask} />
            } />

            <Route path="/add" element={
              <AddTask addTask={addTask} />
            } />

            <Route path="/details/:id" element={
              <TaskDetails tasks={tasks} deleteTask={deleteTask}
                toggleTask={toggleTask} updateTask={updateTask} />
            } />

            <Route path="/completed" element={
              <CompletedTasks tasks={completedTasks} />
            } />
          </Routes>
        )}

        <footer>© 2026 Task Manager</footer>
      </div>
    </BrowserRouter>
  );
}

function Dashboard({ tasks, active, completed }) {
  return (
    <main className="container">
      <h1>Dashboard</h1>
      <p className="subtitle">Welcome to your Task Manager</p>
      <div className="stats">
        <div className="stat-card">
          <h2>{tasks.length}</h2>
          <p>Total Tasks</p>
        </div>
        <div className="stat-card">
          <h2>{active}</h2>
          <p>Active Tasks</p>
        </div>
        <div className="stat-card">
          <h2>{completed}</h2>
          <p>Completed Tasks</p>
        </div>
      </div>
      <Link className="main-button" to="/add">+ Add New Task</Link>
      <Link className="main-button secondary" to="/tasks">View All Tasks</Link>
    </main>
  );
}

function AddTask({ addTask }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "Medium",
    category: "Academic",
    dueDate: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask({
      ...form,
      raisedDate: new Date().toLocaleString()
    });
    navigate("/tasks");
  };

  return (
    <main className="container">
      <h1>Add New Task</h1>
      <form className="task-form" onSubmit={handleSubmit}>
        <label>Task Title</label>
        <input name="title" value={form.title}
          onChange={handleChange} required />

        <label>Description</label>
        <textarea name="description" value={form.description}
          onChange={handleChange} required />

        <label>Priority</label>
        <select name="priority" value={form.priority} onChange={handleChange}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <label>Category</label>
        <select name="category" value={form.category} onChange={handleChange}>
          <option>Academic</option>
          <option>Personal</option>
        </select>

        <label>Due Date</label>
        <input type="date" name="dueDate" value={form.dueDate}
          onChange={handleChange} required />

        <button type="submit">Create Task</button>
      </form>
    </main>
  );
}

function TaskList({ tasks, filter, setFilter, deleteTask, toggleTask }) {
  const filtered = filter === "All"
    ? tasks
    : tasks.filter((task) => task.priority === filter ||
        task.category === filter || task.status === filter);

  return (
    <main className="container">
      <h1>All Tasks</h1>
      <div className="filters">
        <label>Filter:</label>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
          <option>Academic</option>
          <option>Personal</option>
          <option>Raised</option>
          <option>Pending</option>
          <option>Closed</option>
        </select>
      </div>

      {filtered.length === 0 ? <p>No tasks found.</p> :
        filtered.map((task) => (
          <div className="task-card" key={task.id}>
            <div>
              <h3>{task.title}</h3>
              <p>{task.category} | {task.priority} Priority</p>
              <p>Status: {task.status}</p>
              <p>Due: {task.dueDate}</p>
            </div>
            <div className="task-actions">
              <Link to={`/details/${task.id}`}>View Details</Link>
              <button onClick={() => toggleTask(task.id)}>
                {task.status === "Closed" ? "Reopen" : "Complete"}
              </button>
              <button className="delete"
                onClick={() => deleteTask(task.id)}>Delete</button>
            </div>
          </div>
        ))
      }
    </main>
  );
}

function TaskDetails({ tasks, deleteTask, toggleTask, updateTask }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((item) => item.id === Number(id));
  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");

  if (!task) return <main className="container"><h2>Task not found.</h2><Link to="/tasks">Back to Tasks</Link></main>;

  return (
    <main className="container">
      <h1>Task Details</h1>
      {editing ? (
        <div className="task-form">
          <label>Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
          <label>Description</label>
          <textarea value={description}
            onChange={(e) => setDescription(e.target.value)} />
          <button onClick={() => {
            updateTask(task.id, { title, description });
            setEditing(false);
          }}>Save Changes</button>
        </div>
      ) : (
        <div className="task-card details">
          <h2>{task.title}</h2>
          <p>{task.description}</p>
          <p>Priority: {task.priority}</p>
          <p>Category: {task.category}</p>
          <p>Status: {task.status}</p>
          <p>Raised: {task.raisedDate}</p>
          <p>Due Date: {task.dueDate}</p>
        </div>
      )}

      <div className="task-actions">
        <button onClick={() => setEditing(!editing)}>Edit Task</button>
        <button onClick={() => toggleTask(task.id)}>Change Status</button>
        <button className="delete" onClick={() => {
          deleteTask(task.id);
          navigate("/tasks");
        }}>Delete Task</button>
      </div>
      <Link to="/tasks">Back to Tasks</Link>
    </main>
  );
}

function CompletedTasks({ tasks }) {
  return (
    <main className="container">
      <h1>Completed Tasks</h1>
      {tasks.length === 0 ? <p>No completed tasks yet.</p> :
        tasks.map((task) => (
          <div className="task-card" key={task.id}>
            <h3>{task.title}</h3>
            <p>{task.category} | {task.priority}</p>
            <p>Status: Closed</p>
            <Link to={`/details/${task.id}`}>View Details</Link>
          </div>
        ))
      }
    </main>
  );
}

export default AppContent;