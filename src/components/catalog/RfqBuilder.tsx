"use client";

// SECTION 09 · RFQ builder (V01, modo demo).
// Fluxo B2B local: lista editável, contato, revisão e exportação. Nada é enviado.
// Itens ficam no armazenamento local; dados de contato vivem só na memória da página.
import { useEffect, useMemo, useState } from "react";
import { familyById, itemById } from "@/lib/catalog";
import { COPY } from "@/content/copy";
import { useApp, type RfqLine } from "@/lib/app-state";
import { buildPayload, buildSummary, type Contact } from "@/lib/rfq";

const emptyContact: Contact = { company: "", name: "", email: "", phone: "", vessel: "", message: "" };

export function RfqBuilder() {
  const { lang, rfq, addLine, updateLine, removeLine, clearLines } = useApp();
  const t = COPY[lang].rfq;
  const [contact, setContact] = useState<Contact>(emptyContact);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const productLabel = (l: RfqLine) => {
    const it = l.itemId ? itemById.get(l.itemId) : undefined;
    if (!it) return l.product;
    return it.title ? it.title[lang] : familyById.get(it.familyId)!.label[lang];
  };

  const summary = useMemo(
    () => buildSummary(rfq.map((l) => ({ ...l, product: productLabel(l) })), contact, lang),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- productLabel depende só de lang
    [rfq, contact, lang],
  );

  const validate = () => {
    if (!rfq.length) return t.needItems;
    const mailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email.trim());
    if (!contact.company.trim() || !contact.name.trim() || !mailOk) return t.needContact;
    return "";
  };

  const copy = async () => {
    const e = validate();
    setError(e);
    if (e) return;
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError("Clipboard unavailable");
    }
  };

  const download = () => {
    const e = validate();
    setError(e);
    if (e) return;
    const blob = new Blob([JSON.stringify(buildPayload(rfq, contact, lang), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "rfq-draft.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const field = (k: keyof Contact, label: string, type = "text", required = false) => (
    <label className="field">
      <span className="label text-[#5b6672]">
        {label}
        {required && <span aria-hidden> *</span>}
      </span>
      <input
        type={type}
        required={required}
        value={contact[k]}
        onChange={(e) => setContact((c) => ({ ...c, [k]: e.target.value }))}
        autoComplete={k === "email" ? "email" : k === "name" ? "name" : k === "company" ? "organization" : k === "phone" ? "tel" : "off"}
      />
    </label>
  );

  return (
    <section id="rfq" className="bg-white text-black" aria-labelledby="rfq-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p data-reveal className="label flex items-center gap-3 text-[#5b6672]">
              <span className="inline-block h-px w-10 bg-electric" />
              {t.label}
            </p>
            <h2 data-reveal id="rfq-title" className="display mt-6 text-[clamp(44px,6.4vw,112px)] text-black">
              {t.title[0]}
              <br />
              {t.title[1]}
              <span className="text-electric">.</span>
            </h2>
          </div>
          <p className="max-w-[46ch] text-[17px] leading-relaxed text-[#3c4650] md:col-span-5">{t.intro}</p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-12">
          {/* 1. itens */}
          <div className="lg:col-span-7">
            <div className="flex items-baseline justify-between border-b border-black pb-3">
              <h3 className="label text-black">
                01 · {t.items} <span className="text-[#5b6672]">({rfq.length})</span>
              </h3>
              {rfq.length > 0 && (
                <button type="button" onClick={clearLines} className="label text-[#5b6672] underline underline-offset-4 hover:text-black">
                  {t.clear}
                </button>
              )}
            </div>

            {rfq.length === 0 && <p className="py-8 text-[15px] text-[#5b6672]">{t.empty}</p>}

            <ul>
              {rfq.map((l, i) => (
                <li key={l.key} className="border-b border-black/15 py-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="label text-electric">{String(i + 1).padStart(2, "0")}</p>
                      {l.itemId ? (
                        <>
                          <p className="display mt-1 text-[26px] text-black" style={{ lineHeight: 1 }}>
                            {productLabel(l)}
                          </p>
                          <p className="mt-1 text-[14px] text-[#5b6672]">
                            {l.referenceBrand} {l.model}
                          </p>
                        </>
                      ) : (
                        <div className="mt-2 grid gap-3 sm:grid-cols-3">
                          <label className="field">
                            <span className="label text-[#5b6672]">{t.product}</span>
                            <input value={l.product} onChange={(e) => updateLine(l.key, { product: e.target.value })} />
                          </label>
                          <label className="field">
                            <span className="label text-[#5b6672]">{t.make}</span>
                            <input value={l.referenceBrand} onChange={(e) => updateLine(l.key, { referenceBrand: e.target.value })} />
                          </label>
                          <label className="field">
                            <span className="label text-[#5b6672]">{t.model}</span>
                            <input value={l.model} onChange={(e) => updateLine(l.key, { model: e.target.value })} />
                          </label>
                        </div>
                      )}
                    </div>
                    <button type="button" onClick={() => removeLine(l.key)} className="label shrink-0 py-1 text-[#5b6672] underline underline-offset-4 hover:text-black">
                      {t.removeLine}
                    </button>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-[96px_1fr_1.4fr]">
                    <label className="field">
                      <span className="label text-[#5b6672]">{t.qty}</span>
                      <input
                        type="number"
                        min={1}
                        inputMode="numeric"
                        value={l.quantity}
                        onChange={(e) => updateLine(l.key, { quantity: Math.max(1, Math.floor(Number(e.target.value) || 1)) })}
                      />
                    </label>
                    <label className="field">
                      <span className="label text-[#5b6672]">{t.pn}</span>
                      <input value={l.partNumber} onChange={(e) => updateLine(l.key, { partNumber: e.target.value })} />
                    </label>
                    <label className="field">
                      <span className="label text-[#5b6672]">{t.note}</span>
                      <input value={l.note} onChange={(e) => updateLine(l.key, { note: e.target.value })} />
                    </label>
                  </div>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => addLine({ key: `free-${Date.now()}`, product: "", referenceBrand: "", model: "" })}
              className="cta cta-line mt-6"
            >
              <span aria-hidden>+</span>
              {t.addFree}
            </button>
          </div>

          {/* 2. contato e 3. revisão */}
          <div className="lg:col-span-5">
            <h3 className="label border-b border-black pb-3 text-black">02 · {t.contact}</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {field("company", t.company, "text", true)}
              {field("name", t.name, "text", true)}
              {field("email", t.email, "email", true)}
              {field("phone", t.phone, "tel")}
              <div className="sm:col-span-2">{field("vessel", t.vessel)}</div>
              <label className="field sm:col-span-2">
                <span className="label text-[#5b6672]">{t.message}</span>
                <textarea rows={3} value={contact.message} onChange={(e) => setContact((c) => ({ ...c, message: e.target.value }))} />
              </label>
            </div>

            <h3 className="label mt-10 border-b border-black pb-3 text-black">03 · {t.review}</h3>
            <pre className="mt-5 max-h-[320px] overflow-auto whitespace-pre-wrap bg-[#F3F5F7] p-5 font-mono text-[12px] leading-relaxed text-[#1b2229]" data-lenis-prevent tabIndex={0}>
              {summary}
            </pre>

            {error && (
              <p role="alert" className="mt-4 border-l-2 border-[#b3261e] pl-3 text-[14px] text-[#b3261e]">
                {error}
              </p>
            )}
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={copy} className="cta cta-primary">
                {copied ? t.copied : t.copy}
              </button>
              <button type="button" onClick={download} className="cta cta-line">
                {t.download}
              </button>
            </div>
            <p className="mt-5 text-[13px] leading-relaxed text-[#5b6672]">{t.demo}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Atalho flutuante para a lista. Some quando a própria seção de RFQ está na tela. */
export function InquiryChip() {
  const { lang, rfq } = useApp();
  const [atRfq, setAtRfq] = useState(false);
  useEffect(() => {
    const el = document.getElementById("rfq");
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setAtRfq(e.isIntersecting), { rootMargin: "-20% 0px -20% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  if (!rfq.length || atRfq) return null;
  return (
    <a href="#rfq" className="inquiry-chip">
      {COPY[lang].rfq.chip(rfq.length)}
      <span aria-hidden>→</span>
    </a>
  );
}
