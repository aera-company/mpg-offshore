// RFQ: montagem do resumo e do payload, e ponto único de envio.
// Hoje só existe o adaptador demo. Um adaptador real (e-mail, CRM, webhook)
// entra aqui sem tocar no formulário, e exige consentimento, validação no
// servidor, antispam e contato aprovado.
import type { Lang } from "@/lib/catalog";
import type { RfqLine } from "@/lib/app-state";
import { COPY } from "@/content/copy";

export type Contact = { company: string; name: string; email: string; phone: string; vessel: string; message: string };

export type RfqPayload = {
  version: 1;
  createdAt: string;
  lang: Lang;
  lines: Omit<RfqLine, "key">[];
  contact: Omit<Contact, "message">;
  message: string;
};

export function buildPayload(lines: RfqLine[], contact: Contact, lang: Lang): RfqPayload {
  const { message, ...rest } = contact;
  return {
    version: 1,
    createdAt: new Date().toISOString(),
    lang,
    lines: lines.map((l) => ({
      itemId: l.itemId,
      product: l.product,
      referenceBrand: l.referenceBrand,
      model: l.model,
      partNumber: l.partNumber,
      quantity: l.quantity,
      note: l.note,
    })),
    contact: rest,
    message,
  };
}

export function buildSummary(lines: RfqLine[], contact: Contact, lang: Lang) {
  const t = COPY[lang].rfq;
  const out: string[] = [t.summaryTitle, ""];
  if (!lines.length) out.push(`(${t.empty})`);
  lines.forEach((l, i) => {
    const ref = [l.referenceBrand, l.model].filter(Boolean).join(" ");
    out.push(`${String(i + 1).padStart(2, "0")}. ${l.product || "?"}${ref ? ` | ${ref}` : ""}`);
    out.push(`    ${t.qty}: ${l.quantity}${l.partNumber ? ` | PN: ${l.partNumber}` : ""}`);
    if (l.note) out.push(`    ${t.note}: ${l.note}`);
  });
  out.push("", `${t.company}: ${contact.company || "-"}`, `${t.name}: ${contact.name || "-"}`, `${t.email}: ${contact.email || "-"}`);
  if (contact.phone) out.push(`${t.phone.replace(/ \(.*\)/, "")}: ${contact.phone}`);
  if (contact.vessel) out.push(`${t.vessel.replace(/ \(.*\)/, "")}: ${contact.vessel}`);
  if (contact.message) out.push("", contact.message);
  return out.join("\n");
}

export type SubmitResult = { ok: boolean; mode: "demo" };

/** Adaptador demo: não envia nada. */
export async function submitRfq(payload: RfqPayload): Promise<SubmitResult> {
  void payload;
  return { ok: true, mode: "demo" };
}
