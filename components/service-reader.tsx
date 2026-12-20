"use client";

import { useEffect, useRef, useState } from "react";
import type { ProgrammeItem } from "@/lib/service-programmes";

export function ShareProgramme() {
  const [message, setMessage] = useState("");
  const [showLink, setShowLink] = useState(false);

  async function share() {
    const url = new URL("/order-of-service", window.location.origin).href;
    setMessage("");
    setShowLink(false);
    try {
      if (navigator.share) {
        await navigator.share({ title: "Sunday Service — Order of Service", url });
        return;
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setMessage("Programme link copied.");
    } catch {
      setShowLink(true);
    }
  }

  return (
    <div className="programme-share">
      <button type="button" onClick={share}>Share Programme</button>
      <span role="status">{message}</span>
      {showLink && <label>Copy this link <input readOnly value={new URL("/order-of-service", window.location.origin).href} onFocus={(event) => event.currentTarget.select()} /></label>}
    </div>
  );
}

export function ServiceReader({ items }: { items: ProgrammeItem[] }) {
  const list = useRef<HTMLOListElement>(null);
  const [largeText, setLargeText] = useState(false);
  const expandable = items.filter(({ hymn, watchword }) => hymn || watchword);

  function setAll(open: boolean) {
    list.current?.querySelectorAll("details").forEach((detail) => { detail.open = open; });
  }

  useEffect(() => {
    let closedItems: HTMLDetailsElement[] = [];
    function revealHash() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!target || !list.current?.contains(target)) return;
      const details = target.querySelector("details");
      if (details) details.open = true;
    }
    function beforePrint() {
      closedItems = Array.from(list.current?.querySelectorAll<HTMLDetailsElement>("details:not([open])") ?? []);
      closedItems.forEach((detail) => { detail.open = true; });
    }
    function afterPrint() {
      closedItems.forEach((detail) => { detail.open = false; });
      closedItems = [];
    }
    revealHash();
    window.addEventListener("hashchange", revealHash);
    window.addEventListener("beforeprint", beforePrint);
    window.addEventListener("afterprint", afterPrint);
    return () => {
      window.removeEventListener("hashchange", revealHash);
      window.removeEventListener("beforeprint", beforePrint);
      window.removeEventListener("afterprint", afterPrint);
    };
  }, []);

  return (
    <div className={largeText ? "programme-reader programme-reader-large" : "programme-reader"}>
      <nav className="programme-jumps" aria-label="Programme quick links">
        <a href="#programme-sequence">Order of Service</a>
        {expandable.map(({ id, title }) => (
          <a key={id} href={`#${id}`} onClick={() => {
            const detail = document.getElementById(id)?.querySelector("details");
            if (detail) detail.open = true;
          }}>{title}</a>
        ))}
      </nav>
      <div className="programme-controls">
        {expandable.length > 0 && <>
          <button type="button" onClick={() => setAll(true)}>Expand all</button>
          <button type="button" onClick={() => setAll(false)}>Collapse all</button>
          <button type="button" aria-pressed={largeText} onClick={() => setLargeText(!largeText)}>Larger text</button>
        </>}
        <ShareProgramme />
        <button type="button" onClick={() => window.print()}>Print / Save PDF</button>
      </div>
      <h2 id="programme-sequence">Order of Service</h2>
      <ol ref={list} className="programme-sequence">
        {items.map(({ id, title, note, hymn, watchword }) => (
          <li id={id} key={id}>
            {hymn || watchword ? (
              <details>
                <summary>
                  <span>{title}</span>
                  <small>{hymn ? (hymn.number ? `${hymn.book ?? "CAC Hymn"} ${hymn.number} · ${hymn.title}` : hymn.title) : watchword?.reference}</small>
                </summary>
                {hymn && <div className="programme-lyrics">
                  <h3>{hymn.title}</h3>
                  {hymn.number && <p className="programme-hymn-meta">{hymn.book ?? "CAC Hymn"} {hymn.number}{hymn.meter && ` · ${hymn.meter}`}{hymn.reference && ` · ${hymn.reference}`}</p>}
                  {hymn.scripture && <p><em>{hymn.scripture}</em></p>}
                  {hymn.sections.map(({ label, lines }, index) => (
                    <div className={/chorus|refrain/i.test(label) ? "programme-chorus" : undefined} key={index}>
                      <h4>{label}</h4>
                      <p>{lines.join("\n")}</p>
                    </div>
                  ))}
                  {hymn.amen && <p><em>{hymn.amen}</em></p>}
                </div>}
                {watchword && <blockquote className="programme-watchword">
                  <p>“{watchword.text}”</p>
                  <footer>{watchword.reference}</footer>
                </blockquote>}
              </details>
            ) : <strong>{title}</strong>}
            {note && <p>{note}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
