"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";
import { Id, type Doc } from "../../../../convex/_generated/dataModel";
import styles from "./Panel.module.css";

type HeroData = Doc<"hero"> & {
  avatarImageUrl: string | null;
  resumeFileUrl: string | null;
};

export default function HeroAdmin() {
  const hero = useQuery(api.hero.get);

  if (hero === undefined) {
    return <p className={styles.empty}>Loading profile details…</p>;
  }

  return <HeroAdminForm key={JSON.stringify(hero)} hero={hero} />;
}

function HeroAdminForm({ hero }: { hero: HeroData | null }) {
  const upsert = useMutation(api.hero.upsert);
  const generateUploadUrl = useMutation(api.hero.generateUploadUrl);
  const [form, setForm] = useState(() => ({
    name: hero?.name ?? "",
    title: hero?.title ?? "",
    tagline: hero?.tagline ?? "",
    bio: hero?.bio ?? "",
    avatarUrl: hero?.avatarUrl ?? "",
    avatarStorageId: hero?.avatarStorageId ?? null as Id<"_storage"> | null,
    imagePreviewUrl: hero?.avatarImageUrl ?? hero?.avatarUrl ?? "",
    resumeUrl: hero?.resumeUrl ?? "",
    resumeStorageId: hero?.resumeStorageId ?? null as Id<"_storage"> | null,
    location: hero?.location ?? "",
    email: hero?.email ?? "",
  }));
  const [pendingImage, setPendingImage] = useState<File | null>(null);
  const [pendingResume, setPendingResume] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [resumeError, setResumeError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isResumeDragging, setIsResumeDragging] = useState(false);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);
  const dragCounterRef = useRef(0);
  const resumeDragCounterRef = useRef(0);

  useEffect(() => {
    const previewUrl = form.imagePreviewUrl;
    if (!previewUrl.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [form.imagePreviewUrl]);

  const acceptImage = (file?: File) => {
    if (!file) return;

    const supportedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!supportedTypes.includes(file.type)) {
      setError("Choose a JPG, PNG, WebP, or GIF image.");
      if (imageInputRef.current) imageInputRef.current.value = "";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("The image must be 10 MB or smaller.");
      if (imageInputRef.current) imageInputRef.current.value = "";
      return;
    }

    setError("");
    setSaved(false);
    setPendingImage(file);
    setForm((current) => ({
      ...current,
      avatarUrl: "",
      avatarStorageId: null,
      imagePreviewUrl: URL.createObjectURL(file),
    }));
  };

  const acceptResume = (file?: File) => {
    if (!file) return;

    if (
      !file.name.toLowerCase().endsWith(".pdf") ||
      (file.type !== "" && file.type !== "application/pdf")
    ) {
      setResumeError("Choose a PDF file.");
      if (resumeInputRef.current) resumeInputRef.current.value = "";
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setResumeError("The PDF must be 10 MB or smaller.");
      if (resumeInputRef.current) resumeInputRef.current.value = "";
      return;
    }

    setResumeError("");
    setSaved(false);
    setPendingResume(file);
    setForm((current) => ({
      ...current,
      resumeUrl: "",
      resumeStorageId: null,
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    acceptImage(e.currentTarget.files?.[0]);
  };

  const handleResumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    acceptResume(e.currentTarget.files?.[0]);
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (saving || !Array.from(e.dataTransfer.types).includes("Files")) return;
    dragCounterRef.current += 1;
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragCounterRef.current = Math.max(0, dragCounterRef.current - 1);
    if (dragCounterRef.current === 0) setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    dragCounterRef.current = 0;
    setIsDragging(false);
    acceptImage(e.dataTransfer.files[0]);
  };

  const handleResumeDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (saving || !Array.from(e.dataTransfer.types).includes("Files")) return;
    resumeDragCounterRef.current += 1;
    setIsResumeDragging(true);
  };

  const handleResumeDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    resumeDragCounterRef.current = Math.max(0, resumeDragCounterRef.current - 1);
    if (resumeDragCounterRef.current === 0) setIsResumeDragging(false);
  };

  const handleResumeDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    resumeDragCounterRef.current = 0;
    setIsResumeDragging(false);
    acceptResume(e.dataTransfer.files[0]);
  };

  const handleAvatarUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const avatarUrl = e.target.value;
    setError("");
    setSaved(false);
    setPendingImage(null);
    setForm((current) => ({
      ...current,
      avatarUrl,
      avatarStorageId: null,
      imagePreviewUrl: avatarUrl,
    }));
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const clearImage = () => {
    setPendingImage(null);
    setForm((current) => ({
      ...current,
      avatarUrl: "",
      avatarStorageId: null,
      imagePreviewUrl: "",
    }));
    setError("");
    setSaved(false);
    if (imageInputRef.current) imageInputRef.current.value = "";
  };

  const handleResumeUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setResumeError("");
    setSaved(false);
    setPendingResume(null);
    setForm((current) => ({
      ...current,
      resumeUrl: e.target.value,
      resumeStorageId: null,
    }));
    if (resumeInputRef.current) resumeInputRef.current.value = "";
  };

  const clearResume = () => {
    setPendingResume(null);
    setForm((current) => ({
      ...current,
      resumeUrl: "",
      resumeStorageId: null,
    }));
    setResumeError("");
    setSaved(false);
    if (resumeInputRef.current) resumeInputRef.current.value = "";
  };

  const set = (field: string) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    try {
      const uploadFile = async (file: File, label: string) => {
        const uploadUrl = await generateUploadUrl();
        const response = await fetch(uploadUrl, {
          method: "POST",
          headers: { "Content-Type": file.type || "application/pdf" },
          body: file,
        });
        if (!response.ok) {
          throw new Error(`${label} upload failed. Please try again.`);
        }

        const result: unknown = await response.json();
        if (
          typeof result !== "object" ||
          result === null ||
          !("storageId" in result) ||
          typeof result.storageId !== "string"
        ) {
          throw new Error(`${label} upload returned an invalid response.`);
        }
        return result.storageId as Id<"_storage">;
      };

      let uploadedImageId: Id<"_storage"> | null = form.avatarStorageId;
      if (pendingImage) {
        uploadedImageId = await uploadFile(pendingImage, "Image");
      }
      const uploadedResumeId = pendingResume
        ? await uploadFile(pendingResume, "CV")
        : form.resumeStorageId;

      await upsert({
        name: form.name,
        title: form.title,
        tagline: form.tagline,
        bio: form.bio,
        avatarUrl: uploadedImageId ? undefined : form.avatarUrl || undefined,
        avatarStorageId: uploadedImageId,
        resumeUrl: uploadedResumeId ? undefined : form.resumeUrl || undefined,
        resumeStorageId: uploadedResumeId,
        location: form.location || undefined,
        email: form.email || undefined,
      });
      setPendingImage(null);
      setPendingResume(null);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Could not save your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.grid2}>
        <div className="form-group">
          <label className="form-label">Full Name</label>
          <input className="input" value={form.name} onChange={set("name")} placeholder="Your Name" required />
        </div>
        <div className="form-group">
          <label className="form-label">Title / Role</label>
          <input className="input" value={form.title} onChange={set("title")} placeholder="Product Engineer" required />
        </div>
      </div>
      <div className="form-group">
        <label className="form-label">Tagline (short, punchy line)</label>
        <input className="input" value={form.tagline} onChange={set("tagline")} placeholder="I build things that matter." required />
      </div>
      <div className="form-group">
        <label className="form-label">Bio</label>
        <textarea className="textarea" rows={4} value={form.bio} onChange={set("bio")} placeholder="A longer description about you..." required />
      </div>
      <div className={styles.grid2}>
        <div className="form-group">
          <label className="form-label">Location</label>
          <input className="input" value={form.location} onChange={set("location")} placeholder="Philippines" />
        </div>
        <div className="form-group">
          <label className="form-label">Email</label>
          <input className="input" type="email" value={form.email} onChange={set("email")} placeholder="hello@example.com" />
        </div>
      </div>
      <div className={styles.grid2}>
        <div className="form-group">
          <span className="form-label">Profile image</span>
          <div
            className={`${styles.projectImagePicker} ${styles.heroImageDropzone}`}
            data-dragging={isDragging}
            onDragEnter={handleDragEnter}
            onDragOver={(e) => {
              e.preventDefault();
              if (!saving && Array.from(e.dataTransfer.types).includes("Files")) {
                e.dataTransfer.dropEffect = "copy";
                setIsDragging(true);
              }
            }}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {form.imagePreviewUrl ? (
              <Image
                className={styles.projectImagePreview}
                src={form.imagePreviewUrl}
                alt="Profile image preview"
                width={160}
                height={160}
                unoptimized
              />
            ) : (
              <div className={styles.projectImagePlaceholder} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>
              </div>
            )}
            <div className={styles.projectImageControls}>
              <input
                ref={imageInputRef}
                id="hero-avatar"
                className="sr-only"
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif"
                onChange={handleImageChange}
                disabled={saving}
              />
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => imageInputRef.current?.click()}
                disabled={saving}
              >
                {form.imagePreviewUrl ? "Choose another image" : "Upload image"}
              </button>
              {form.imagePreviewUrl && (
                <button type="button" className="btn btn-ghost" onClick={clearImage} disabled={saving}>
                  Remove image
                </button>
              )}
              <span className={styles.projectImageHelp}>
                {isDragging
                  ? "Drop your image to upload"
                  : "Drag an image here or choose one. JPG, PNG, WebP, or GIF, up to 10 MB."}
              </span>
            </div>
          </div>
          {error && <span className={styles.projectImageError} role="alert">{error}</span>}
        </div>
        <div className="flex flex-col gap-4">
          <div className="form-group">
            <label className="form-label" htmlFor="hero-avatar-url">Or use an image URL</label>
            <input id="hero-avatar-url" className="input" value={form.avatarUrl} onChange={handleAvatarUrlChange} placeholder="https://..." />
          </div>
          <div className="form-group">
            <span className="form-label">CV / Resume (PDF)</span>
            <div
              className={styles.resumeDropzone}
              data-dragging={isResumeDragging}
              onDragEnter={handleResumeDragEnter}
              onDragOver={(e) => {
                e.preventDefault();
                if (!saving && Array.from(e.dataTransfer.types).includes("Files")) {
                  e.dataTransfer.dropEffect = "copy";
                  setIsResumeDragging(true);
                }
              }}
              onDragLeave={handleResumeDragLeave}
              onDrop={handleResumeDrop}
            >
              <span className={styles.resumeFileName} aria-live="polite">
                {pendingResume?.name ||
                  (form.resumeStorageId
                    ? "A CV is uploaded"
                    : form.resumeUrl
                      ? "Using external CV URL"
                      : "No CV uploaded")}
              </span>
              <input
                ref={resumeInputRef}
                id="hero-resume"
                className="sr-only"
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleResumeChange}
                disabled={saving}
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => resumeInputRef.current?.click()}
                  disabled={saving}
                >
                  {form.resumeStorageId || pendingResume ? "Replace CV" : "Upload CV"}
                </button>
                {(form.resumeStorageId || pendingResume || form.resumeUrl) && (
                  <button type="button" className="btn btn-ghost" onClick={clearResume} disabled={saving}>
                    Remove CV
                  </button>
                )}
              </div>
              <span className={styles.resumeHelp}>
                {isResumeDragging
                  ? "Drop your PDF here"
                  : "Drag a PDF here or choose a file. PDF only, up to 10 MB."}
              </span>
            </div>
            {resumeError && <span className={styles.projectImageError} role="alert">{resumeError}</span>}
            <label className="form-label mt-4" htmlFor="hero-resume-url">Or use an external CV URL</label>
            <input
              id="hero-resume-url"
              className="input"
              type="url"
              value={form.resumeUrl}
              onChange={handleResumeUrlChange}
              placeholder="https://..."
            />
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving…" : "Save Changes"}
        </button>
        {saved && <span className={styles.savedMsg}>✓ Saved!</span>}
      </div>
    </form>
  );
}
