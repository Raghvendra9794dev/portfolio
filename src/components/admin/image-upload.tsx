"use client";

import { useState } from "react";

export function ImageUpload({
  name,
  defaultValue = "",
  label,
}: {
  name: string;
  defaultValue?: string;
  label: string;
}) {
  const [url, setUrl] = useState(defaultValue);
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  const onChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setPending(true);
    setError("");
    const body = new FormData();
    body.append("file", file);
    const response = await fetch("/api/upload", { method: "POST", body });
    const data = (await response.json()) as { url?: string; error?: string };
    setPending(false);
    if (!response.ok || !data.url) {
      setError(data.error || "Upload failed.");
      return;
    }
    setUrl(data.url);
  };

  return (
    <label className="block">
      <span className="admin-label">{label}</span>
      <input type="hidden" name={name} value={url} />
      <input className="admin-input" type="file" accept="image/*" onChange={onChange} />
      {pending ? <p className="mt-2 text-sm text-[var(--muted)]">Uploading...</p> : null}
      {error ? <p className="mt-2 text-sm text-red-300">{error}</p> : null}
      {url ? <p className="mt-2 text-sm text-[var(--gold)]">{url}</p> : null}
    </label>
  );
}
