"use client";

import { useState, useTransition } from "react";
import { Check, NotebookPen } from "lucide-react";
import { updateNotes } from "./actions";

/** Private follow-up note on a registration ("called, will come Monday"…). Saves on demand. */
export function NotesEditor({ id, notes }: { id: string; notes: string | null }) {
  const [open, setOpen] = useState(Boolean(notes));
  const [value, setValue] = useState(notes ?? "");
  const [saved, setSaved] = useState(notes ?? "");
  const [pending, start] = useTransition();
  const dirty = value.trim() !== saved.trim();

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex h-9 items-center gap-2 rounded-xl px-3 text-[13px] font-medium text-muted transition hover:bg-surface hover:text-ink"
      >
        <NotebookPen className="h-4 w-4" /> Add note
      </button>
    );
  }

  return (
    <div className="mt-3 w-full">
      <label className="sr-only" htmlFor={`notes-${id}`}>
        Follow-up note
      </label>
      <textarea
        id={`notes-${id}`}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        rows={2}
        maxLength={2000}
        // Cards without a note only show the box after a click on "Add note": put the cursor in it.
        autoFocus={!notes}
        dir="auto"
        placeholder="Follow-up note (only visible here): called, will come Monday…"
        className="w-full resize-y rounded-xl border border-amber-200 bg-amber-50/60 px-3 py-2 text-[13.5px] text-ink outline-none transition placeholder:text-amber-900/40 focus:border-amber-300 focus:ring-4 focus:ring-amber-100"
      />
      <div className="mt-1.5 flex items-center gap-3">
        <button
          type="button"
          disabled={!dirty || pending}
          onClick={() => {
            const fd = new FormData();
            fd.set("id", id);
            fd.set("notes", value);
            start(async () => {
              await updateNotes(fd);
              setSaved(value);
            });
          }}
          className="h-8 rounded-lg bg-ink px-3 text-[12.5px] font-medium text-white transition hover:bg-ink-soft disabled:opacity-40"
        >
          {pending ? "Saving…" : "Save note"}
        </button>
        {!dirty && saved && (
          <span className="inline-flex items-center gap-1 text-[12.5px] text-emerald-700">
            <Check className="h-3.5 w-3.5" /> Saved
          </span>
        )}
      </div>
    </div>
  );
}
