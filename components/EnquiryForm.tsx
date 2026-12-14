"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";

type Field = { name: string; label: string; type?: string; options?: string[]; full?: boolean; required?: boolean; textarea?: boolean };

/**
 * A form with no server behind it yet: on send it opens the visitor's email
 * app with the message filled in, and offers WhatsApp as an alternative.
 */
export function EnquiryForm({ subject, fields, submitLabel }: { subject: string; fields: Field[]; submitLabel: string }) {
  const [body, setBody] = useState<string | null>(null);

  return body ? (
    <div className="form__done" role="status">
      <h3 style={{ fontSize: 26 }}>Your email app should have opened</h3>
      <p>
        If it didn&apos;t, write to <a href={`mailto:${site.email}`}>{site.email}</a> or send the same message on WhatsApp.
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <a className="btn btn--ink" href={whatsappLink(body)} target="_blank" rel="noopener noreferrer">
          Send on WhatsApp
        </a>
        <button type="button" className="btn" onClick={() => setBody(null)}>
          Edit message
        </button>
      </div>
    </div>
  ) : (
    <form
      className="form"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = fields
          .map((f) => `${f.label}: ${String(data.get(f.name) ?? "").trim() || "-"}`)
          .join("\n");
        setBody(text);
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      }}
    >
      {fields.map((f) => (
        <label key={f.name} className={`field${f.full ? " field--full" : ""}`}>
          {f.label}
          {f.options ? (
            <select name={f.name} required={f.required} defaultValue="">
              <option value="" disabled>
                Choose one
              </option>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          ) : f.textarea ? (
            <textarea name={f.name} required={f.required} />
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} />
          )}
        </label>
      ))}
      <div className="field--full">
        <button type="submit" className="btn btn--ink">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
