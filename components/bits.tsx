"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function Breadcrumb({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[.18em] text-[var(--muted)]">
      {items.map((it, i) => (
        <span key={i} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-[var(--accent)]">/</span>}
          {it.href ? (
            <a href={it.href} className="transition hover:text-[var(--fg)]">
              {it.name}
            </a>
          ) : (
            <span aria-current="page" className="text-[var(--fg)]">
              {it.name}
            </span>
          )}
        </span>
      ))}
    </nav>
  );
}

export function CopyButton({
  value,
  copyLabel,
  copiedLabel,
}: {
  value: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };
  return (
    <button
      type="button"
      onClick={onCopy}
      className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[.15em] text-[var(--accent)] transition hover:opacity-70"
    >
      {copied ? <Check size={12} /> : <Copy size={12} />}
      {copied ? copiedLabel : copyLabel}
    </button>
  );
}

export function AddressCard({
  label,
  value,
  copyLabel,
  copiedLabel,
  href,
  hrefLabel,
}: {
  label: string;
  value: string;
  copyLabel: string;
  copiedLabel: string;
  href?: string;
  hrefLabel?: string;
}) {
  return (
    <div className="glass flex min-h-36 flex-col justify-between gap-4 p-5">
      <span className="text-[9px] uppercase tracking-[.2em] text-[var(--muted)]">{label}</span>
      <div>
        <div className="break-all font-mono text-[13px] leading-6">{value}</div>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <CopyButton value={value} copyLabel={copyLabel} copiedLabel={copiedLabel} />
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-[10px] uppercase tracking-[.15em] text-[var(--muted)] transition hover:text-[var(--fg)]"
            >
              {hrefLabel ?? "View"}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
