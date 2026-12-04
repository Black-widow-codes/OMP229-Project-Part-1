import { useEffect, useState } from "react";
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
  useNavigate
} from "react-router-dom";
import "./App.css";
import Tasks from "./pages/Tasks.jsx";
import Profile from "./pages/Profile.jsx";
import Users from "./pages/Users.jsx";

const API = "/api/users";

async function apiRequest(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {})
      }
    });
  } catch {
    throw new Error("Cannot connect to the server. Check that Express is running.");
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}

function Home({ user }) {
  return (
    <section className="home-page">
      <div className="home-hero">
       <img
  src="/mytask-logo.png"
  alt="MyTask Personal Task Manager"
  className="home-logo"
  width={1169}
  height={383}
  fetchPriority="high"
/>

        <h1>Organize Your Tasks. Achieve Your Goals.</h1>

        <p className="home-description">
          MyTask is your personal task management application.
          Create tasks, set due dates, monitor progress, and
          stay organized in one convenient place.
        </p>
	<p className="home-description">
  Stay productive, manage your priorities, and accomplish
  your daily goals with MyTask.
</p>

        <div className="home-actions">
          {user ? (
            <NavLink to="/tasks" className="home-primary-button">
              Go to My Tasks
            </NavLink>
          ) : (
            <>
              <NavLink to="/signup" className="home-primary-button">
                Get Started
              </NavLink>
              <NavLink to="/signin" className="home-secondary-button">
                Sign In
              </NavLink>
            </>
          )}
        </div>
      </div>

      <div className="home-features">
        <article>
          <h2>Create Tasks</h2>
          <p>Add tasks and organize your responsibilities.</p>
        </article>

        <article>
          <h2>Track Progress</h2>
          <p>Manage pending, in-progress, and completed tasks.</p>
        </article>

        <article>
          <h2>Stay Organized</h2>
          <p>Set due dates and manage your daily priorities.</p>
        </article>
      </div>
    </section>
  );
}
function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiRequest("/register", {
        method: "POST",
        body: JSON.stringify(form)
      });
      navigate("/signin", {
        state: { message: "Registration successful. Please sign in." }
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Create an Account</h1>
      <form onSubmit={submit} className="auth-form">
        <label>Full Name</label>
        <input
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <label>Email</label>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <label>Password</label>
        <input
          required
          type="password"
          minLength={6}
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error && <p role="alert" className="error">{error}</p>}
        <button disabled={loading}>
          {loading ? "Creating account..." : "Sign Up"}
        </button>
      </form>
    </section>
  );
}

function SignIn({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await apiRequest("/login", {
        method: "POST",
        body: JSON.stringify(form)
      });
      onLogin(data.token, data.user);
      navigate("/tasks", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <h1>Sign In</h1>
      <form onSubmit={submit} className="auth-form">
        <label>Email</label>
        <input
          required
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <label>Password</label>
        <input
          required
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        {error && <p role="alert" className="error">{error}</p>}
        <button disabled={loading}>
          {loading ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </section>
  );
}

function ProtectedRoute({ user, children }) {
  return user ? children : <Navigate to="/signin" replace />;
}

function App() {
  const [token, setToken] = useState(
    () => sessionStorage.getItem("mytask_token")
  );
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(() => Boolean(token));

useEffect(() => {
  if (!token) {
    return;
  }

    let cancelled = false;

    apiRequest("/profile", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((data) => {
        if (!cancelled) setUser(data.user);
      })
      .catch(() => {
        if (!cancelled) {
          sessionStorage.removeItem("mytask_token");
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setChecking(false);
      });

    return () => { cancelled = true; };
  }, [token]);

  function login(newToken, newUser) {
    sessionStorage.setItem("mytask_token", newToken);
    setToken(newToken);
    setUser(newUser);
    setChecking(false);
  }

  function logout() {
    sessionStorage.removeItem("mytask_token");
    setToken(null);
    setUser(null);
  }

  if (checking) return <p className="container">Loading MyTask...</p>;

  return (
    <BrowserRouter>
      <header className="header">
       <NavLink to="/" className="brand">
  <img
    src="/mytask-logo.png"
    alt="MyTask"
    className="nav-logo"
    width={1169}
    height={383}
  />
</NavLink>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          {user ? (
            <>
              <NavLink to="/tasks">My Tasks</NavLink>
              <NavLink to="/users">Users</NavLink>
              <NavLink to="/profile">My Profile</NavLink>
              <button onClick={logout}>Sign Out</button>
            </>
          ) : (
            <>
              <NavLink to="/signup">Sign Up</NavLink>
              <NavLink to="/signin">Sign In</NavLink>
            </>
          )}
        </nav>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<Home user={user} />} />
          <Route
            path="/signup"
            element={user ? <Navigate to="/tasks" /> : <SignUp />}
          />
          <Route
            path="/signin"
            element={user ? <Navigate to="/tasks" /> : <SignIn onLogin={login} />}
          />
          <Route
            path="/tasks"
            element={<ProtectedRoute user={user}><Tasks /></ProtectedRoute>}
          />
          <Route
            path="/profile"
            element={<ProtectedRoute user={user}><Profile user={user} onUpdate={setUser} onDelete={logout} /></ProtectedRoute>}
          />
          <Route
            path="/users"
            element={<ProtectedRoute user={user}><Users /></ProtectedRoute>}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer>© {new Date().getFullYear()} MyTask — COMP229 Web Application Development</footer>
    </BrowserRouter>
  );
}

export default App;




