import { useState } from "react";

export default function Profile({ user, onUpdate, onDelete }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function request(method) {
    const token = sessionStorage.getItem("mytask_token");

    const response = await fetch("/api/users/profile", {
      method,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      ...(method === "PUT"
        ? { body: JSON.stringify({ name, email }) }
        : {})
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed");
    }

    return data;
  }

  async function saveProfile(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const data = await request("PUT");
      onUpdate(data.user);
      setMessage("Profile updated successfully.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function deleteAccount() {
    const confirmed = window.confirm(
      "Delete your MyTask account and all its tasks? This cannot be undone."
    );

    if (!confirmed) return;

    try {
      setError("");
      await request("DELETE");
      onDelete();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <h1>My Profile</h1>
      <p>View and manage your MyTask account.</p>

      <form className="auth-form" onSubmit={saveProfile}>
        <label htmlFor="profile-name">Full Name</label>
        <input
          id="profile-name"
          required
          value={name}
          onChange={e => setName(e.target.value)}
        />

        <label htmlFor="profile-email">Email</label>
        <input
          id="profile-email"
          type="email"
          required
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        {error && <p className="error" role="alert">{error}</p>}
        {message && <p role="status">{message}</p>}

        <button disabled={saving}>
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>

      <hr style={{ marginTop: 35 }} />

      <h2>Delete Account</h2>
      <p>Deleting your account also permanently deletes your tasks.</p>

      <button
        type="button"
        onClick={deleteAccount}
        style={{
          background: "#b42318",
          color: "white",
          border: "none",
          borderRadius: 6,
          padding: "12px 18px",
          cursor: "pointer"
        }}
      >
        Delete My Account
      </button>
    </section>
  );
}
