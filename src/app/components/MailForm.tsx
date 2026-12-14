import { useState, type FormEvent } from "react";
import { site } from "../content/site";
import Btn from "./Btn";

type Field = {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  chips?: string[];
  required?: boolean;
  auto?: string;
  placeholder?: string;
};

export default function MailForm({
  subject,
  fields,
  submit,
}: {
  subject: string;
  fields: Field[];
  submit: string;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const check = (f: Field, v = values[f.name] ?? "") => {
    if (f.required && !v.trim()) return `Please enter ${f.label.toLowerCase()}.`;
    if (f.type === "email" && v && !/^\S+@\S+\.\S+$/.test(v)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    fields.forEach((f) => {
      const m = check(f);
      if (m) next[f.name] = m;
    });
    setErrors(next);
    const first = fields.find((f) => next[f.name]);
    if (first) {
      document.getElementById(`f-${first.name}`)?.focus();
      return;
    }
    const body = fields
      .map((f) => `${f.label}: ${values[f.name] ?? ""}`)
      .join("\n\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        if (f.chips) {
          const selected = values[f.name] ?? "";
          return (
            <div className="field" key={f.name}>
              <span className="field__label" id={`${id}-lbl`}>
                {f.label}
              </span>
              <div className="topic-chips" role="radiogroup" aria-labelledby={`${id}-lbl`}>
                {f.chips.map((chip) => {
                  const active = selected === chip;
                  return (
                    <button
                      key={chip}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      className={`topic-chip ${active ? "is-active" : ""}`}
                      onClick={() =>
                        setValues({ ...values, [f.name]: active ? "" : chip })
                      }
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        }

        const common = {
          id,
          name: f.name,
          value: values[f.name] ?? "",
          placeholder: f.placeholder,
          "aria-invalid": Boolean(errors[f.name]),
          "aria-describedby": errors[f.name] ? `${id}-err` : undefined,
          onChange: (e: { target: { value: string } }) =>
            setValues({ ...values, [f.name]: e.target.value }),
          onBlur: () => setErrors({ ...errors, [f.name]: check(f) }),
        };

        return (
          <div className="field" key={f.name}>
            <label htmlFor={id}>
              {f.label}
              {f.required && <span aria-hidden="true"> *</span>}
            </label>
            {f.textarea ? (
              <textarea {...common} rows={5} />
            ) : (
              <input {...common} type={f.type ?? "text"} autoComplete={f.auto} />
            )}
            {errors[f.name] && (
              <span className="field__err" id={`${id}-err`} role="alert">
                {errors[f.name]}
              </span>
            )}
          </div>
        );
      })}

      <div className="form__actions">
        <Btn type="submit" variant="accent" size="md">
          {submit}
        </Btn>
        <p className="form__note">
          Opens your mail app to{" "}
          <a className="inline-link" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
      </div>

      {sent && (
        <p className="form__ok" role="status">
          Your mail app should open with your message ready. If it did not open, write directly to{" "}
          {site.email}.
        </p>
      )}
    </form>
  );
}
