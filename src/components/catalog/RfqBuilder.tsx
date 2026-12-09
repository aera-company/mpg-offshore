"use client";

// SECTION 11 · Request a solution (V03, modo demonstrativo).
// Duas jornadas: A) cotação de peças e equipamentos (lista do Explorer, preservada)
// e B) solicitação de serviço técnico e operacional. Nada é enviado.
// Itens da lista ficam no armazenamento local; contato vive só na memória da página.
// Ao visitante só aparece texto legível: nada de JSON nem dados técnicos.
import { useEffect, useMemo, useState } from "react";
import { familyById, itemById } from "@/lib/catalog";
import { COPY } from "@/content/copy";
import { CHAPTERS, type ServiceId } from "@/content/chapters";
import { useApp, type RfqLine } from "@/lib/app-state";
import { buildSummary, type Contact } from "@/lib/rfq";
import { Eyebrow, Title, rd } from "@/components/sections/parts";

type Tab = "quote" | "service";
type ServiceReq = { category: ServiceId | ""; asset: string; equipment: string; need: string; location: string; urgency: number };

const emptyContact: Contact = { company: "", name: "", email: "", phone: "", vessel: "", message: "" };
const emptyService: ServiceReq = { category: "", asset: "", equipment: "", need: "", location: "", urgency: 0 };
const mailOk = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim());

/**
 * `only`: mostra uma jornada só (a home usa só serviço; peças ficam em /products).
 * `embedded`: sem cabeçalho de seção, para viver dentro de outro capítulo.
 */
export function RfqBuilder({ only, embedded = false }: { only?: Tab; embedded?: boolean } = {}) {
  const { lang } = useApp();
  const t = CHAPTERS[lang].request;
  const [tabState, setTab] = useState<Tab>(only ?? "quote");
  const tab = only ?? tabState;
  const [contact, setContact] = useState<Contact>(emptyContact);
  const [service, setService] = useState<ServiceReq>(emptyService);

  // outras seções abrem a jornada de serviço já preenchida
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ tab?: Tab; service?: ServiceId; need?: string }>).detail ?? {};
      if (d.tab) setTab(d.tab);
      if (d.service || d.need) setService((s) => ({ ...s, category: d.service ?? s.category, need: d.need ?? s.need }));
    };
    window.addEventListener("mpg:request", on);
    return () => window.removeEventListener("mpg:request", on);
  }, []);

  const journeys = (
    <>
      {!only && (
        <div role="tablist" aria-label={t.eyebrow[1]} className="req-tabs mt-12">
          {(["quote", "service"] as const).map((k) => (
            <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="req-tab">
              {t.tabs[k]}
            </button>
          ))}
        </div>
      )}
      <div className={only ? "" : "mt-10"}>
        {tab === "quote" ? (
          <QuoteJourney contact={contact} setContact={setContact} />
        ) : (
          <ServiceJourney contact={contact} setContact={setContact} req={service} setReq={setService} />
        )}
      </div>
      <p className="mt-8 text-[13px] text-ink-3">{t.demo}</p>
    </>
  );

  if (embedded) return <div id="rfq" className="scroll-mt-24">{journeys}</div>;

  return (
    <section id="rfq" className="bg-white text-ink" aria-labelledby="rfq-title">
      <div className="mx-auto max-w-[1680px] px-[var(--gutter)] py-24 md:py-36">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <Eyebrow n={t.eyebrow[0]}>{t.eyebrow[1]}</Eyebrow>
            <Title lines={t.title} id="rfq-title" light />
          </div>
          <p data-reveal style={rd(2)} className="lede text-ink-2 md:col-span-5">
            {t.lede}
          </p>
        </div>

        {journeys}
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- campos */
function ContactFields({ contact, setContact, withVessel }: { contact: Contact; setContact: (f: (c: Contact) => Contact) => void; withVessel: boolean }) {
  const { lang } = useApp();
  const t = COPY[lang].rfq;
  const f = (k: keyof Contact, label: string, type = "text", required = false, span = false) => (
    <label className={`field ${span ? "sm:col-span-2" : ""}`}>
      <span className="text-[13px] text-ink-2">
        {label}
        {required && <span aria-hidden className="text-electric"> *</span>}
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
    <div className="grid gap-4 sm:grid-cols-2">
      {f("company", t.company, "text", true)}
      {f("name", t.name, "text", true)}
      {f("email", t.email, "email", true)}
      {f("phone", t.phone, "tel")}
      {withVessel && f("vessel", t.vessel, "text", false, true)}
    </div>
  );
}

function Panel({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="flex items-baseline gap-3 border-b border-ink pb-3 text-[15px] font-medium text-ink">
        <span className="font-mono text-[11px] tracking-[0.12em] text-electric">{n}</span>
        {title}
      </h3>
      <div className="pt-5">{children}</div>
    </div>
  );
}

function useCopy() {
  const [copied, setCopied] = useState(false);
  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
      return true;
    } catch {
      return false;
    }
  };
  return { copied, copy };
}

/* ------------------------------------------------------- A · cotação */
function QuoteJourney({ contact, setContact }: { contact: Contact; setContact: (f: (c: Contact) => Contact) => void }) {
  const { lang, rfq, addLine, updateLine, removeLine, clearLines } = useApp();
  const t = COPY[lang].rfq;
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const { copied, copy } = useCopy();

  const productLabel = (l: RfqLine) => {
    const it = l.itemId ? itemById.get(l.itemId) : undefined;
    if (!it) return l.product;
    return it.title ? it.title[lang] : familyById.get(it.familyId)!.label[lang];
  };

  const summary = useMemo(
    () => buildSummary(rfq.map((l) => ({ ...l, product: productLabel(l) })), { ...contact, message }, lang),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- productLabel depende só de lang
    [rfq, contact, message, lang],
  );

  const send = async () => {
    const e = !rfq.length ? t.needItems : !contact.company.trim() || !contact.name.trim() || !mailOk(contact.email) ? t.needContact : "";
    setError(e);
    if (!e && !(await copy(summary))) setError("Clipboard unavailable");
  };

  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Panel n="01" title={`${t.items} (${rfq.length})`}>
          {rfq.length === 0 && <p className="py-4 text-[15px] text-ink-3">{t.empty}</p>}
          <ul>
            {rfq.map((l) => (
              <li key={l.key} className="border-b border-rule py-5 first:pt-0">
                <div className="flex items-start justify-between gap-4">
                  {l.itemId ? (
                    <div>
                      <p className="text-[19px] font-medium tracking-[-0.015em] text-ink">{productLabel(l)}</p>
                      <p className="mt-1 text-[14px] text-ink-3">
                        {l.referenceBrand} {l.model}
                      </p>
                    </div>
                  ) : (
                    <div className="grid flex-1 gap-3 sm:grid-cols-3">
                      {(
                        [
                          ["product", t.product],
                          ["referenceBrand", t.make],
                          ["model", t.model],
                        ] as const
                      ).map(([k, label]) => (
                        <label key={k} className="field">
                          <span className="text-[13px] text-ink-2">{label}</span>
                          <input value={l[k]} onChange={(e) => updateLine(l.key, { [k]: e.target.value })} />
                        </label>
                      ))}
                    </div>
                  )}
                  <button type="button" onClick={() => removeLine(l.key)} className="shrink-0 py-1 text-[13px] text-ink-3 underline underline-offset-4 hover:text-ink">
                    {t.removeLine}
                  </button>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-[96px_1fr_1.4fr]">
                  <label className="field">
                    <span className="text-[13px] text-ink-2">{t.qty}</span>
                    <input
                      type="number"
                      min={1}
                      inputMode="numeric"
                      value={l.quantity}
                      onChange={(e) => updateLine(l.key, { quantity: Math.max(1, Math.floor(Number(e.target.value) || 1)) })}
                    />
                  </label>
                  <label className="field">
                    <span className="text-[13px] text-ink-2">{t.pn}</span>
                    <input value={l.partNumber} onChange={(e) => updateLine(l.key, { partNumber: e.target.value })} />
                  </label>
                  <label className="field">
                    <span className="text-[13px] text-ink-2">{t.note}</span>
                    <input value={l.note} onChange={(e) => updateLine(l.key, { note: e.target.value })} />
                  </label>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => addLine({ key: `free-${Date.now()}`, product: "", referenceBrand: "", model: "" })} className="cta cta-line">
              <span aria-hidden>+</span>
              {t.addFree}
            </button>
            <a href="#products" className="text-[14px] font-medium text-electric">
              {lang === "pt" ? "Voltar ao product explorer" : "Back to the product explorer"} →
            </a>
            {rfq.length > 0 && (
              <button type="button" onClick={clearLines} className="ml-auto text-[13px] text-ink-3 underline underline-offset-4 hover:text-ink">
                {t.clear}
              </button>
            )}
          </div>
        </Panel>
      </div>

      <div className="lg:col-span-5">
        <Panel n="02" title={t.contact}>
          <ContactFields contact={contact} setContact={setContact} withVessel />
          <label className="field mt-4">
            <span className="text-[13px] text-ink-2">{t.message}</span>
            <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
        </Panel>
        <div className="mt-10">
          <Panel n="03" title={t.review}>
            <ReviewList
              rows={rfq.map((l) => ({
                title: productLabel(l) || "?",
                meta: [`${l.referenceBrand} ${l.model}`.trim(), `${t.qty} ${l.quantity}`, l.partNumber && `PN ${l.partNumber}`].filter(Boolean).join(" · "),
                note: l.note,
              }))}
              contact={contact}
              empty={t.empty}
            />
            {error && (
              <p role="alert" className="mt-4 border-l-2 border-[#b3261e] pl-3 text-[14px] text-[#b3261e]">
                {error}
              </p>
            )}
            <button type="button" onClick={send} className="cta cta-primary mt-6 w-full justify-center sm:w-auto">
              {copied ? t.copied : t.copy}
            </button>
          </Panel>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------- B · serviço */
function ServiceJourney({
  contact,
  setContact,
  req,
  setReq,
}: {
  contact: Contact;
  setContact: (f: (c: Contact) => Contact) => void;
  req: ServiceReq;
  setReq: (f: (r: ServiceReq) => ServiceReq) => void;
}) {
  const { lang } = useApp();
  const t = CHAPTERS[lang].request.service;
  const items = CHAPTERS[lang].services.items;
  const [error, setError] = useState("");
  const { copied, copy } = useCopy();
  const cat = items.find((x) => x.id === req.category);

  const summary = [
    t.summaryTitle,
    "",
    `${t.category}: ${cat?.name ?? "-"}`,
    `${t.asset}: ${req.asset || "-"}`,
    `${t.equipment}: ${req.equipment || "-"}`,
    `${t.location}: ${req.location || "-"}`,
    `${t.urgency}: ${t.urgencies[req.urgency]}`,
    "",
    req.need || "-",
    "",
    `${t.company}: ${contact.company || "-"}`,
    `${t.name}: ${contact.name || "-"}`,
    `${t.email}: ${contact.email || "-"}`,
    ...(contact.phone ? [`${t.phone.replace(/ \(.*\)/, "")}: ${contact.phone}`] : []),
  ].join("\n");

  const send = async () => {
    const e = !req.category || !req.need.trim() || !contact.company.trim() || !contact.name.trim() || !mailOk(contact.email) ? t.needFields : "";
    setError(e);
    if (!e && !(await copy(summary))) setError("Clipboard unavailable");
  };

  const input = (k: "asset" | "equipment" | "location", label: string, hint?: string) => (
    <label className="field">
      <span className="text-[13px] text-ink-2">{label}</span>
      <input value={req[k]} placeholder={hint} onChange={(e) => setReq((r) => ({ ...r, [k]: e.target.value }))} />
    </label>
  );

  return (
    <div className="grid gap-14 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <Panel n="01" title={t.category}>
          <label className="field">
            <span className="sr-only">{t.category}</span>
            <select value={req.category} onChange={(e) => setReq((r) => ({ ...r, category: e.target.value as ServiceId }))}>
              <option value="">{t.choose}</option>
              {items.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.n} · {x.name}
                </option>
              ))}
            </select>
          </label>
          {cat && <p className="mt-3 text-[14px] leading-relaxed text-ink-3">{cat.body}</p>}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {input("asset", t.asset)}
            {input("equipment", t.equipment, t.equipmentHint)}
            {input("location", t.location)}
            <fieldset className="field">
              <legend className="mb-1.5 text-[13px] text-ink-2">{t.urgency}</legend>
              <div className="flex flex-wrap gap-2">
                {t.urgencies.map((u, i) => (
                  <label key={u} className="choice relative">
                    <input type="radio" name="urgency" checked={req.urgency === i} onChange={() => setReq((r) => ({ ...r, urgency: i }))} />
                    {u}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>
          <label className="field mt-4">
            <span className="text-[13px] text-ink-2">
              {t.need}
              <span aria-hidden className="text-electric"> *</span>
            </span>
            <textarea rows={5} value={req.need} onChange={(e) => setReq((r) => ({ ...r, need: e.target.value }))} />
          </label>
        </Panel>
      </div>

      <div className="lg:col-span-5">
        <Panel n="02" title={t.contact}>
          <ContactFields contact={contact} setContact={setContact} withVessel={false} />
        </Panel>
        <div className="mt-10">
          <Panel n="03" title={t.review}>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[14px]">
              {(
                [
                  [t.category, cat?.name],
                  [t.asset, req.asset],
                  [t.equipment, req.equipment],
                  [t.location, req.location],
                  [t.urgency, t.urgencies[req.urgency]],
                  [t.company, contact.company],
                  [t.name, contact.name],
                  [t.email, contact.email],
                ] as const
              ).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="text-ink">{v || "–"}</dd>
                </div>
              ))}
            </dl>
            {error && (
              <p role="alert" className="mt-4 border-l-2 border-[#b3261e] pl-3 text-[14px] text-[#b3261e]">
                {error}
              </p>
            )}
            <button type="button" onClick={send} className="cta cta-primary mt-6 w-full justify-center sm:w-auto">
              {copied ? t.copied : t.copy}
            </button>
          </Panel>
        </div>
      </div>
    </div>
  );
}

function ReviewList({ rows, contact, empty }: { rows: { title: string; meta: string; note?: string }[]; contact: Contact; empty: string }) {
  return (
    <div>
      {rows.length === 0 ? (
        <p className="text-[14px] text-ink-3">{empty}</p>
      ) : (
        <ol className="grid gap-3">
          {rows.map((r, i) => (
            <li key={i} className="grid grid-cols-[28px_1fr] text-[14px]">
              <span className="font-mono text-[11px] leading-[22px] text-electric">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="font-medium text-ink">{r.title}</span>
                <span className="block text-ink-3">{r.meta}</span>
                {r.note && <span className="block text-ink-2">{r.note}</span>}
              </span>
            </li>
          ))}
        </ol>
      )}
      {(contact.company || contact.name || contact.email) && (
        <p className="mt-4 border-t border-rule pt-3 text-[14px] text-ink-2">{[contact.company, contact.name, contact.email].filter(Boolean).join(" · ")}</p>
      )}
    </div>
  );
}

/** Atalho flutuante para a lista. Some quando a própria seção de solicitação está na tela. */
export function InquiryChip({ href = "#rfq" }: { href?: string }) {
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
    <a href={href} className="inquiry-chip">
      {COPY[lang].rfq.chip(rfq.length)}
      <span aria-hidden>→</span>
    </a>
  );
}
