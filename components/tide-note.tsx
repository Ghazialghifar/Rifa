"use client";

import { useState } from "react";

export function TideNote() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="tide-note" aria-labelledby="tide-note-title">
      <div>
        <p className="label">Catatan jeda</p>
        <h2 id="tide-note-title">Berhenti sejenak sebelum melanjutkan.</h2>
      </div>
      <div>
        <button
          type="button"
          className="tide-note-toggle"
          aria-expanded={open}
          aria-controls="tide-note-message"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Tutup catatan" : "Buka catatan"}
          <span aria-hidden="true">→</span>
        </button>
        <p id="tide-note-message" className="tide-note-message" hidden={!open}>
          Perhatikan satu hal di sekitar Anda yang terasa stabil dan nyata saat ini.
        </p>
      </div>
    </aside>
  );
}
