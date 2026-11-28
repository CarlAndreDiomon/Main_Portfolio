"use client";

import { useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import type { Id } from "../../../../convex/_generated/dataModel";
import styles from "./Panel.module.css";

const EMPTY = {
  company: "",
  role: "",
  description: "",
  dateLabel: "",
  startDate: "",
  endDate: "",
  location: "",
  logoUrl: "",
  highlights: [] as string[],
  tags: [] as string[],
  order: 0,
};

type ExperienceForm = typeof EMPTY;
type TextField = Exclude<keyof ExperienceForm, "highlights" | "tags" | "order">;

export default function ExperienceAdmin() {
  const exp = useQuery(api.experience.list);
  const create = useMutation(api.experience.create);
  const update = useMutation(api.experience.update);
  const remove = useMutation(api.experience.remove);

  const [form, setForm] = useState(EMPTY);
  const [editId, setEditId] = useState<Id<"experience"> | null>(null);
  const [tagInput, setTagInput] = useState("");
  const [highlightInput, setHighlightInput] = useState("");
  const [saved, setSaved] = useState(false);

  const set = (field: TextField) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => setForm((current) => ({ ...current, [field]: event.target.value }));

  const addTag = () => {
    const tag = tagInput.trim();
    if (!tag) return;
    setForm((current) => ({ ...current, tags: [...current.tags, tag] }));
    setTagInput("");
  };

  const removeTag = (tag: string) => {
    setForm((current) => ({
      ...current,
      tags: current.tags.filter((item) => item !== tag),
    }));
  };

  const addHighlight = () => {
    const highlight = highlightInput.trim();
    if (!highlight) return;
    setForm((current) => ({
      ...current,
      highlights: [...current.highlights, highlight],
    }));
    setHighlightInput("");
  };

  const removeHighlight = (index: number) => {
    setForm((current) => ({
      ...current,
      highlights: current.highlights.filter((_, itemIndex) => itemIndex !== index),
    }));
  };

  const startEdit = (entry: NonNullable<typeof exp>[number]) => {
    setEditId(entry._id);
    setForm({
      company: entry.company,
      role: entry.role,
      description: entry.description,
      dateLabel: entry.dateLabel ?? "",
      startDate: entry.startDate,
      endDate: entry.endDate ?? "",
      location: entry.location ?? "",
      logoUrl: entry.logoUrl ?? "",
      highlights: [...(entry.highlights ?? [])],
      tags: [...entry.tags],
      order: entry.order,
    });
    setHighlightInput("");
  };

  const reset = () => {
    setEditId(null);
    setForm({ ...EMPTY, highlights: [], tags: [] });
    setTagInput("");
    setHighlightInput("");
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const payload = {
      company: form.company.trim(),
      role: form.role.trim(),
      description: form.description.trim(),
      dateLabel: form.dateLabel.trim(),
      startDate: form.startDate.trim(),
      endDate: form.endDate.trim() || undefined,
      location: form.location.trim() || undefined,
      logoUrl: form.logoUrl.trim() || undefined,
      highlights: form.highlights.map((highlight) => highlight.trim()).filter(Boolean),
      tags: form.tags,
      order: form.order,
    };

    if (editId) await update({ id: editId, ...payload });
    else await create(payload);

    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    reset();
  };

  const sorted = [...(exp ?? [])].sort((a, b) => a.order - b.order);

  return (
    <div>
      <div className={styles.listHeader}>
        <span className={styles.listTitle}>{sorted.length} Entries</span>
        {editId && (
          <button className="btn btn-ghost" onClick={reset}>
            + New
          </button>
        )}
      </div>

      <div className={styles.list}>
        {sorted.length === 0 && <p className={styles.empty}>No experience or education entries yet.</p>}
        {sorted.map((entry) => (
          <div key={entry._id} className={styles.listItem}>
            <div className={styles.listItemInfo}>
              <div className={styles.listItemTitle}>
                {entry.role} · {entry.company}
              </div>
              <div className={styles.listItemMeta}>
                {entry.startDate} — {entry.endDate || "Present"}
                {entry.dateLabel ? ` · ${entry.dateLabel}` : ""}
              </div>
            </div>
            <div className={styles.listItemActions}>
              <button className={styles.btnEdit} onClick={() => startEdit(entry)}>
                Edit
              </button>
              <button
                className={styles.btnDelete}
                onClick={() => remove({ id: entry._id })}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.formSection}>
        <p className={styles.formSectionTitle}>
          {editId ? "✏️ Edit Journey Entry" : "➕ Add Journey Entry"}
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className={styles.grid2}>
            <div className="form-group">
              <label className="form-label">Role / Degree</label>
              <input
                className="input"
                value={form.role}
                onChange={set("role")}
                required
                placeholder="Bachelor of Science in Information Technology"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Company / Institution</label>
              <input
                className="input"
                value={form.company}
                onChange={set("company")}
                required
                placeholder="University of Antique"
              />
            </div>
          </div>

          <div className={styles.grid2}>
            <div className="form-group">
              <label className="form-label">Start Year / Date</label>
              <input
                className="input"
                value={form.startDate}
                onChange={set("startDate")}
                required
                placeholder="2023"
              />
            </div>
            <div className="form-group">
              <label className="form-label">End Year / Date</label>
              <input
                className="input"
                value={form.endDate}
                onChange={set("endDate")}
                placeholder="2027"
              />
            </div>
          </div>

          <div className={styles.grid2}>
            <div className="form-group">
              <label className="form-label">Timeline Badge (optional)</label>
              <input
                className="input"
                value={form.dateLabel}
                onChange={set("dateLabel")}
                placeholder="Expected June 2027"
              />
              <p className="mt-1 text-xs text-zinc-400">
                Shown beneath the role or degree title.
              </p>
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input
                className="input"
                value={form.location}
                onChange={set("location")}
                placeholder="Sibalom, Antique"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Summary</label>
            <textarea
              className="textarea"
              rows={3}
              value={form.description}
              onChange={set("description")}
              required
              placeholder="A short overview of your studies, role, or focus."
            />
          </div>

          <div className="form-group">
            <label className="form-label">Highlights / Responsibilities</label>
            <p className="mb-2 text-xs text-zinc-400">
              Add each achievement or responsibility as its own bullet point.
            </p>
            <div className={styles.tagInput}>
              <input
                className="input"
                value={highlightInput}
                onChange={(event) => setHighlightInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    addHighlight();
                  }
                }}
                placeholder="Serving as System Architect & Co-Developer..."
              />
              <button type="button" className="btn btn-outline" onClick={addHighlight}>
                Add
              </button>
            </div>
            {form.highlights.length > 0 && (
              <ul className="mt-3 space-y-2">
                {form.highlights.map((highlight, index) => (
                  <li
                    key={`${highlight}-${index}`}
                    className="flex items-start gap-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-500"
                    />
                    <span className="min-w-0 flex-1">{highlight}</span>
                    <button
                      type="button"
                      className={styles.tagRemove}
                      aria-label={`Remove highlight ${index + 1}`}
                      onClick={() => removeHighlight(index)}
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className={styles.grid2}>
            <div className="form-group">
              <label className="form-label">Skills / Focus Tags</label>
              <div className={styles.tagInput}>
                <input
                  className="input"
                  value={tagInput}
                  onChange={(event) => setTagInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      addTag();
                    }
                  }}
                  placeholder="React, system architecture..."
                />
                <button type="button" className="btn btn-outline" onClick={addTag}>
                  Add
                </button>
              </div>
              <div className={styles.tags}>
                {form.tags.map((tag) => (
                  <span key={tag} className={styles.tagBadge}>
                    {tag}
                    <button
                      type="button"
                      className={styles.tagRemove}
                      aria-label={`Remove ${tag}`}
                      onClick={() => removeTag(tag)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Order</label>
              <input
                className="input"
                type="number"
                value={form.order}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    order: Number(event.target.value),
                  }))
                }
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <button type="submit" className="btn btn-primary">
              {editId ? "Update Entry" : "Add Entry"}
            </button>
            {editId && (
              <button type="button" className="btn btn-outline" onClick={reset}>
                Cancel
              </button>
            )}
            {saved && <span className={styles.savedMsg}>✓ Saved!</span>}
          </div>
        </form>
      </div>
    </div>
  );
}
