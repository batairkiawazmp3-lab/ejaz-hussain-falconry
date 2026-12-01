"use client";

import { useId, useMemo, useState, type FormEvent } from "react";
import { Copy, Mail } from "lucide-react";
import { site } from "@/config/site";
import type { Dictionary } from "@/locales/en";
import { buildMailto } from "@/lib/mailto";

type Labels = Dictionary["contact"]["builder"];
type FieldKey = keyof Labels["fields"];

const LIMITS: Record<FieldKey, number> = {
  fullName: 100,
  company: 120,
  website: 200,
  email: 160,
  country: 80,
  category: 120,
  campaignType: 120,
  budget: 80,
  timeline: 80,
  details: 1200,
};

const EMAIL_RE = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[^\s@<>()[\]\\,;:"]{2,}$/;
const URL_RE = /^https?:\/\/[^\s<>"]+\.[^\s<>"]{2,}$/i;

/** Removes control characters (keeps line breaks in the details field). */
function clean(v: string, multiline: boolean) {
  const stripped = v.replace(multiline ? /[\u0000-\u0009\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "");
  return stripped.trim();
}

/**
 * Client-side sponsorship inquiry builder.
 * - Never sends or stores anything; it prepares an email draft to the
 *   official address only, or copies the text for manual sending.
 * - Without JavaScript the <form> falls back to a mailto: submission.
 */
export function InquiryBuilder({ labels }: { labels: Labels }) {
  const uid = useId();
  const [values, setValues] = useState<Record<FieldKey, string>>({
    fullName: "",
    company: "",
    website: "",
    email: "",
    country: "",
    category: "",
    campaignType: "",
    budget: "",
    timeline: "",
    details: "",
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [showPreview, setShowPreview] = useState(false);

  const set = (k: FieldKey) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value.slice(0, LIMITS[k]) }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const draft = useMemo(() => {
    const order: FieldKey[] = ["fullName", "company", "website", "email", "country", "category", "campaignType", "budget", "timeline"];
    const lines = order
      .map((k) => [k, clean(values[k], false)] as const)
      .filter(([, v]) => v)
      .map(([k, v]) => `${labels.fields[k]}: ${v}`);
    const details = clean(values.details, true);
    const body = [labels.emailIntro, "", ...lines, ...(details ? ["", `${labels.fields.details}:`, details] : []), "", labels.emailOutro].join("\n");
    const company = clean(values.company, false);
    const subject = company ? labels.emailSubject.replace("{company}", company) : labels.emailSubjectFallback;
    return { subject, body };
  }, [values, labels]);

  function validate(): boolean {
    const er: Partial<Record<FieldKey, string>> = {};
    const email = values.email.trim();
    const website = values.website.trim();
    if (email && !EMAIL_RE.test(email)) er.email = labels.errors.email;
    if (website && !URL_RE.test(website)) er.website = labels.errors.website;
    (Object.keys(LIMITS) as FieldKey[]).forEach((k) => {
      if (values[k].length > LIMITS[k]) er[k] = labels.errors.tooLong;
    });
    setErrors(er);
    const firstBad = (Object.keys(er) as FieldKey[])[0];
    if (firstBad) {
      setStatus({ kind: "error", text: labels.errors.summary });
      document.getElementById(`${uid}-${firstBad}`)?.focus();
      return false;
    }
    return true;
  }

  function onOpen(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus({ kind: "ok", text: labels.opened });
    window.location.href = buildMailto(draft.subject, draft.body);
  }

  async function onCopy() {
    if (!validate()) return;
    const text = `${site.contactEmail}\n${draft.subject}\n\n${draft.body}`;
    try {
      await navigator.clipboard.writeText(text);
      setStatus({ kind: "ok", text: labels.copied });
    } catch {
      setShowPreview(true);
      setStatus({ kind: "error", text: labels.copyFailed });
    }
  }

  const inputCls = (k: FieldKey) =>
    `mt-1.5 block w-full rounded-[3px] border bg-paper px-3.5 py-2.5 text-ink placeholder:text-ink-soft/60 focus:outline-2 focus:outline-offset-1 focus:outline-gold-deep ${
      errors[k] ? "border-red-700" : "border-line-ink"
    }`;

  const field = (k: FieldKey, type: "text" | "email" | "url", autoComplete: string, placeholder?: string, ltr = false) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="text-sm font-semibold text-ink">
        {labels.fields[k]}
      </label>
      <input
        id={`${uid}-${k}`}
        name={labels.fields[k]}
        type={type}
        value={values[k]}
        onChange={set(k)}
        maxLength={LIMITS[k]}
        autoComplete={autoComplete}
        placeholder={placeholder}
        dir={ltr ? "ltr" : undefined}
        aria-invalid={errors[k] ? true : undefined}
        aria-describedby={errors[k] ? `${uid}-${k}-err` : undefined}
        className={inputCls(k)}
      />
      {errors[k] ? (
        <p id={`${uid}-${k}-err`} className="mt-1 text-sm text-red-800">
          {errors[k]}
        </p>
      ) : null}
    </div>
  );

  const select = (k: FieldKey, options: string[]) => (
    <div>
      <label htmlFor={`${uid}-${k}`} className="text-sm font-semibold text-ink">
        {labels.fields[k]}
      </label>
      <select id={`${uid}-${k}`} name={labels.fields[k]} value={values[k]} onChange={set(k)} className={inputCls(k)}>
        <option value="">{labels.selectPlaceholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <form
      action={`mailto:${site.contactEmail}`}
      method="post"
      encType="text/plain"
      onSubmit={onOpen}
      noValidate
      className="space-y-6"
    >
      <noscript>
        <p className="rounded-[3px] border border-gold-deep/40 bg-paper p-4 text-sm text-ink">{labels.noJs}</p>
      </noscript>
      <div className="grid gap-5 sm:grid-cols-2">
        {field("fullName", "text", "name")}
        {field("company", "text", "organization")}
        {field("website", "url", "url", labels.placeholders.website, true)}
        {field("email", "email", "email", labels.placeholders.email, true)}
        {field("country", "text", "country-name")}
        {select("category", labels.categoryOptions)}
        {select("campaignType", labels.campaignOptions)}
        {select("budget", labels.budgetOptions)}
        {select("timeline", labels.timelineOptions)}
      </div>
      <div>
        <label htmlFor={`${uid}-details`} className="text-sm font-semibold text-ink">
          {labels.fields.details}
        </label>
        <textarea
          id={`${uid}-details`}
          name={labels.fields.details}
          rows={6}
          value={values.details}
          onChange={set("details")}
          maxLength={LIMITS.details}
          placeholder={labels.placeholders.details}
          aria-describedby={`${uid}-details-count ${uid}-sensitive`}
          className={inputCls("details")}
        />
        <div className="mt-1 flex flex-wrap justify-between gap-2 text-xs text-ink-soft">
          <span id={`${uid}-sensitive`}>{labels.sensitiveNote}</span>
          <span id={`${uid}-details-count`} className="tabular-nums">
            {labels.charCount.replace("{n}", String(values.details.length)).replace("{max}", String(LIMITS.details))}
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center gap-2 rounded-[3px] bg-obsidian px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-olive"
        >
          <Mail aria-hidden="true" className="size-4" />
          {labels.open}
        </button>
        <button
          type="button"
          onClick={onCopy}
          className="inline-flex min-h-11 items-center gap-2 rounded-[3px] border border-ink/30 px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-gold-deep hover:text-gold-deep"
        >
          <Copy aria-hidden="true" className="size-4" />
          {labels.copy}
        </button>
        <button
          type="button"
          onClick={() => setShowPreview((s) => !s)}
          aria-expanded={showPreview}
          aria-controls={`${uid}-preview`}
          className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-gold-deep underline decoration-gold-deep/40 underline-offset-4"
        >
          {labels.previewTitle}
        </button>
      </div>

      <p role="status" aria-live="polite" className={`min-h-6 text-sm ${status?.kind === "error" ? "text-red-800" : "text-ink"}`}>
        {status?.text ?? ""}
      </p>
      <p className="text-xs text-ink-soft">{labels.notSentNote}</p>

      {showPreview ? (
        <div id={`${uid}-preview`}>
          <label htmlFor={`${uid}-preview-text`} className="text-sm font-semibold text-ink">
            {labels.previewTitle}
          </label>
          <textarea
            id={`${uid}-preview-text`}
            readOnly
            rows={12}
            value={`${site.contactEmail}\n${draft.subject}\n\n${draft.body}`}
            onFocus={(e) => e.currentTarget.select()}
            className="mt-1.5 block w-full rounded-[3px] border border-line-ink bg-ivory px-3.5 py-2.5 font-sans text-sm text-ink"
          />
        </div>
      ) : null}
    </form>
  );
}
