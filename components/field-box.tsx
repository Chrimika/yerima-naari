"use client";

import { CircleAlert } from "lucide-react";
import type { Field } from "@/lib/registration";

const inputClass =
  "w-full rounded-2xl border-2 bg-white px-4 py-3.5 text-base text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-teal";

export function FieldBox({
  field,
  value,
  error,
  onChange,
}: {
  field: Field;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  const id = `f-${field.name}`;
  const describe = [field.hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const common = {
    id,
    name: field.name,
    value,
    required: field.required,
    "aria-invalid": Boolean(error),
    "aria-describedby": describe,
    className: `${inputClass} ${error ? "border-red-600" : "border-line"}`,
  };

  const label = (
    <>
      {field.label}
      {!field.required && <span className="ml-2 font-normal text-muted">(facultatif)</span>}
    </>
  );
  const messages = (
    <>
      {field.hint && (
        <p id={`${id}-hint`} className="mt-2 text-sm text-muted">
          {field.hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-red-700">
          <CircleAlert className="h-4 w-4 shrink-0" />
          {error}
        </p>
      )}
    </>
  );

  // Choices are shown as buttons: easier to tap than a drop-down list on a phone.
  if (field.type === "choice") {
    return (
      <fieldset data-field aria-describedby={describe}>
        <legend className="mb-2.5 text-sm font-bold">{label}</legend>
        <div className="flex flex-wrap gap-2.5">
          {field.options!.map((o, i) => (
            <label
              key={o}
              className="relative cursor-pointer rounded-full border-2 border-line bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:border-teal has-checked:border-teal-dark has-checked:bg-teal-dark has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-orange-light"
            >
              <input
                type="radio"
                id={i === 0 ? id : undefined}
                name={field.name}
                value={o}
                checked={value === o}
                required={field.required}
                onChange={() => onChange(o)}
                className="sr-only"
              />
              {o}
            </label>
          ))}
        </div>
        {messages}
      </fieldset>
    );
  }

  return (
    <div data-field>
      <label htmlFor={id} className="mb-2.5 block text-sm font-bold">
        {label}
      </label>
      {field.type === "textarea" ? (
        <textarea {...common} rows={4} maxLength={field.max} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input
          {...common}
          type={field.type}
          maxLength={field.max}
          placeholder={field.placeholder}
          autoComplete={field.autoComplete}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
      {messages}
    </div>
  );
}
