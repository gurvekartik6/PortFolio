import { useEffect, useState } from "react";
import { ArrowLeft, ImagePlus, LogOut, Plus, Save, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { defaultContent, usePortfolioContent } from "../context/PortfolioContentContext";

async function requestAdmin(action, credentials = {}) {
  const response = await fetch("/api/admin", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, ...credentials }),
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.error || "Admin request failed.");
  return result;
}

const SECTIONS = [
  ["profile", "Profile"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["education", "Education"],
  ["certifications", "Certifications"],
  ["hackathons", "Hackathons"],
  ["currentlyBuilding", "Currently building"],
  ["team", "Team"],
  ["categories", "Project categories"],
];

const IMAGE_FIELDS = new Set(["image", "photo", "portrait", "avatar", "cover", "thumbnail"]);

function emptyLike(value) {
  if (Array.isArray(value)) return [];
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, child]) => [key, emptyLike(child)]));
  }
  if (typeof value === "number") return 0;
  if (typeof value === "boolean") return false;
  return "";
}

function updateAtPath(value, path, nextValue) {
  if (path.length === 0) return nextValue;
  const [key, ...rest] = path;
  if (Array.isArray(value)) {
    const updated = [...value];
    updated[key] = updateAtPath(updated[key], rest, nextValue);
    return updated;
  }
  return { ...value, [key]: updateAtPath(value[key], rest, nextValue) };
}

function JsonFields({ value, path = [], onChange, onUpload, uploadingPath, disabled }) {
  if (Array.isArray(value)) {
    return (
      <div className="admin-array">
        {value.map((item, index) => (
          <div className="admin-array-item" key={`${path.join(".")}-${index}`}>
            <JsonFields
              value={item}
              path={[...path, index]}
              onChange={onChange}
              onUpload={onUpload}
              uploadingPath={uploadingPath}
              disabled={disabled}
            />
            <button
              type="button"
              className="admin-icon-button danger"
              onClick={() => onChange(path, value.filter((_, itemIndex) => itemIndex !== index))}
              aria-label="Remove item"
              disabled={disabled}
            ><Trash2 size={16} /></button>
          </div>
        ))}
        <button
          type="button"
          className="admin-secondary-button"
          onClick={() => onChange(path, [...value, emptyLike(value[0] ?? "")])}
          disabled={disabled}
        ><Plus size={15} /> Add item</button>
      </div>
    );
  }

  if (value && typeof value === "object") {
    return (
      <div className={path.length ? "admin-object" : "admin-object-root"}>
        {Object.entries(value).map(([key, child]) => {
          const childPath = [...path, key];
          const label = key.replace(/([A-Z])/g, " $1").replace(/^./, (letter) => letter.toUpperCase());
          if (child && typeof child === "object") {
            return (
              <fieldset className="admin-fieldset" key={key}>
                <legend>{label}</legend>
                <JsonFields
                  value={child}
                  path={childPath}
                  onChange={onChange}
                  onUpload={onUpload}
                  uploadingPath={uploadingPath}
                  disabled={disabled}
                />
              </fieldset>
            );
          }
          if (typeof child === "boolean") {
            return (
              <label className="admin-checkbox" key={key}>
                <input
                  type="checkbox"
                  checked={child}
                  onChange={(event) => onChange(childPath, event.target.checked)}
                  disabled={disabled}
                />
                {label}
              </label>
            );
          }
          const isImageField = IMAGE_FIELDS.has(key.toLowerCase());
          return (
            <label className="admin-field" key={key}>
              <span>{label}</span>
              {typeof child === "number" ? (
                <input
                  type="number"
                  value={child}
                  onChange={(event) => onChange(childPath, Number(event.target.value))}
                  disabled={disabled}
                />
              ) : (
                <textarea
                  rows={child.length > 100 ? 4 : 2}
                  value={child}
                  onChange={(event) => onChange(childPath, event.target.value)}
                  disabled={disabled}
                />
              )}
              {isImageField && (
                <span className="admin-upload-row">
                  <input
                    type="file"
                    accept="image/*"
                    aria-label={`Upload ${label}`}
                    disabled={disabled || uploadingPath === childPath.join(".")}
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      if (file) onUpload(childPath, file);
                      event.target.value = "";
                    }}
                  />
                  <span>{uploadingPath === childPath.join(".") ? "Uploading…" : "Upload image"}</span>
                </span>
              )}
            </label>
          );
        })}
      </div>
    );
  }

  return (
    <label className="admin-field admin-scalar">
      <span>{path[path.length - 1] ?? "Value"}</span>
      <input
        value={value ?? ""}
        onChange={(event) => onChange(path, event.target.value)}
        disabled={disabled}
      />
    </label>
  );
}

export default function Admin() {
  const { content, loading, loadError, hasSavedContent, saveContent, uploadImage } = usePortfolioContent();
  const [session, setSession] = useState(false);
  const [authChecked, setAuthChecked] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [draft, setDraft] = useState(content);
  const [section, setSection] = useState("profile");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [uploadingPath, setUploadingPath] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    requestAdmin("session")
      .then(({ authenticated }) => {
        if (active) setSession(authenticated);
      })
      .catch((sessionError) => {
        if (active) setError(sessionError.message || "Could not check the current sign-in session.");
      })
      .finally(() => {
        if (active) setAuthChecked(true);
      });
    return () => { active = false; };
  }, []);

  useEffect(() => setDraft(content), [content]);

  const selectedValue = Array.isArray(draft[section])
    ? draft[section][selectedIndex]
    : draft[section];
  const isCollection = Array.isArray(draft[section]);

  async function handleLogin(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await requestAdmin("login", { email, password });
      setSession(true);
      setPassword("");
    } catch (loginError) {
      setError(loginError.message || "Could not sign in.");
    } finally {
      setBusy(false);
    }
  }

  async function handleLogout() {
    try {
      await requestAdmin("logout");
      setSession(false);
      setNotice("");
    } catch (logoutError) {
      setError(logoutError.message || "Could not sign out.");
    }
  }

  async function handleSave() {
    setBusy(true);
    setNotice("");
    setError("");
    try {
      await saveContent(draft);
      setNotice("Changes saved in this browser.");
    } catch (saveError) {
      setError(saveError.message || "Could not save your changes.");
    } finally {
      setBusy(false);
    }
  }

  async function handleUpload(path, file) {
    setUploadingPath(path.join("."));
    setError("");
    try {
      const url = await uploadImage(file);
      setDraft((current) => updateAtPath(current, path, url));
      setNotice("Image added. Save changes to keep it in this browser.");
    } catch (uploadError) {
      setError(uploadError.message || "Could not upload this image.");
    } finally {
      setUploadingPath("");
    }
  }

  function setSelectedValue(nextValue) {
    const path = isCollection ? [section, selectedIndex] : [section];
    setDraft((current) => updateAtPath(current, path, nextValue));
  }

  function addRecord() {
    const collection = draft[section];
    const template = collection[0] ?? defaultContent[section]?.[0] ?? {};
    const next = emptyLike(template);
    if (next && typeof next === "object" && !Array.isArray(next)) {
      next.id = `${section}-${Date.now()}`;
    }
    setDraft((current) => ({ ...current, [section]: [...current[section], next] }));
    setSelectedIndex(collection.length);
  }

  function removeRecord() {
    const label = typeof selectedValue === "string"
      ? selectedValue
      : selectedValue?.title || selectedValue?.name || selectedValue?.role || `item ${selectedIndex + 1}`;
    if (!window.confirm(`Delete "${label}" from ${SECTIONS.find(([key]) => key === section)?.[1]}?`)) return;
    setDraft((current) => ({ ...current, [section]: current[section].filter((_, index) => index !== selectedIndex) }));
    setSelectedIndex(Math.max(0, selectedIndex - 1));
  }

  async function initializeContent() {
    setDraft(defaultContent);
    setBusy(true);
    setError("");
    try {
      await saveContent(defaultContent);
      setNotice("Current content saved in this browser.");
    } catch (saveError) {
      setError(saveError.message || "Could not initialize the portfolio.");
    } finally {
      setBusy(false);
    }
  }

  if (!authChecked) {
    return (
      <main className="admin-page">
        <section className="admin-login-card">
          <p className="admin-eyebrow">Portfolio admin</p>
          <h1>Checking admin access…</h1>
        </section>
      </main>
    );
  }

  if (!session) {
    return (
      <main className="admin-page">
        <form className="admin-login-card" onSubmit={handleLogin}>
          <p className="admin-eyebrow">Portfolio admin</p>
          <h1>Sign in to edit your site.</h1>
          <p>Use the credentials configured as <code>ADMIN_EMAIL</code> and <code>ADMIN_PASSWORD</code> in the server environment.</p>
          {error && <p className="admin-alert error" role="alert">{error}</p>}
          <label className="admin-field"><span>Email</span><input type="email" autoComplete="username" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
          <label className="admin-field"><span>Password</span><input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
          <button className="admin-primary-button" type="submit" disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button>
          <Link className="admin-back-link" to="/"><ArrowLeft size={14} /> Back to portfolio</Link>
        </form>
      </main>
    );
  }

  return (
    <main className="admin-page">
      <div className="admin-shell">
        <header className="admin-topbar">
          <div><p className="admin-eyebrow">Portfolio admin</p><h1>Content studio</h1></div>
          <div className="admin-top-actions">
            <Link className="admin-secondary-button" to="/"><ArrowLeft size={15} /> View site</Link>
            <button className="admin-secondary-button" onClick={handleLogout}><LogOut size={15} /> Sign out</button>
          </div>
        </header>
        {loadError && <p className="admin-alert error" role="alert">Could not load saved content: {loadError}</p>}
        {!loading && !loadError && !hasSavedContent && (
          <div className="admin-alert">
            <span>No edits have been saved in this browser yet.</span>
            <button className="admin-secondary-button" onClick={initializeContent} disabled={busy}>Save current content</button>
          </div>
        )}
        {error && <p className="admin-alert error" role="alert">{error}</p>}
        {notice && <p className="admin-alert success" role="status">{notice}</p>}

        <div className="admin-workspace">
          <aside className="admin-sidebar" aria-label="Content sections">
            {SECTIONS.map(([key, label]) => (
              <button
                type="button"
                key={key}
                className={section === key ? "active" : ""}
                onClick={() => { setSection(key); setSelectedIndex(0); setError(""); setNotice(""); }}
              >{label}<span>{Array.isArray(draft[key]) ? draft[key].length : "Edit"}</span></button>
            ))}
          </aside>
          <section className="admin-editor">
            <div className="admin-editor-heading">
              <div><p className="admin-eyebrow">Editing</p><h2>{SECTIONS.find(([key]) => key === section)?.[1]}</h2></div>
              <button className="admin-primary-button" onClick={handleSave} disabled={busy || loading}><Save size={16} /> {busy ? "Saving…" : "Save changes"}</button>
            </div>

            {isCollection && (
              <div className="admin-record-list">
                <div className="admin-record-tabs">
                  {draft[section].map((item, index) => (
                    <button
                      type="button"
                      key={item?.id ?? `${section}-${index}`}
                      className={selectedIndex === index ? "active" : ""}
                      onClick={() => setSelectedIndex(index)}
                    >{typeof item === "string" ? item || `Item ${index + 1}` : item?.title || item?.name || item?.role || item?.degree || `Item ${index + 1}`}</button>
                  ))}
                </div>
                <div className="admin-record-actions">
                  <button className="admin-secondary-button" onClick={addRecord}><Plus size={15} /> Add</button>
                  {draft[section].length > 0 && <button className="admin-secondary-button danger" onClick={removeRecord}><Trash2 size={15} /> Delete</button>}
                </div>
              </div>
            )}

            {selectedValue === undefined ? (
              <div className="admin-empty">This section has no items. Use <strong>Add</strong> to create one.</div>
            ) : (
              <div className="admin-form">
                <JsonFields
                  value={selectedValue}
                  path={[]}
                  onChange={(path, value) => path.length === 0
                    ? setSelectedValue(value)
                    : setSelectedValue(updateAtPath(selectedValue, path, value))}
                  onUpload={(path, file) => handleUpload(
                    isCollection ? [section, selectedIndex, ...path] : [section, ...path],
                    file,
                  )}
                  uploadingPath={uploadingPath}
                  disabled={busy}
                />
              </div>
            )}
          </section>
        </div>
        <p className="admin-hint"><ImagePlus size={15} /> Edits and uploaded photos are stored only in this browser. Images must be under 1.2 MB.</p>
      </div>
    </main>
  );
}
