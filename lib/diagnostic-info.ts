// Owner-supplied diagnostic anchors for vehicle pages ("how much" and "how
// long" are the most common repair questions in AI answers).
//
// TODO (owner): fill these in with the real, current values. Never invent
// them. While a value is null, nothing about it renders anywhere: no empty
// heading, no placeholder text, no FAQ entry. Same pattern as
// lib/transmission-page.ts and lib/warranty-providers.ts.
//
// - fee: the diagnostic fee as it completes the sentence "Our diagnostic fee
//   is ___." (e.g. a dollar amount, or "applied to the repair if you
//   proceed"). This is not the labor rate, which is never shown on the site.
// - turnaround: typical diagnostic turnaround, e.g. "most vehicles are
//   diagnosed the same day".

export type DiagnosticInfo = {
  fee: string | null;
  turnaround: string | null;
};

export const DIAGNOSTIC_INFO: DiagnosticInfo = {
  fee: null,
  turnaround: null,
};

type Faq = { question: string; answer: string };

/**
 * Returns the page with the owner-supplied anchors merged in. With the
 * defaults above (both null) it returns the page unchanged. The FAQ is added
 * to the same array that feeds both the visible FAQ and the FAQPage schema, so
 * the two always match.
 */
export function withDiagnosticAnchors<T extends { faqs: Faq[]; timing: string }>(
  page: T,
  vehicle: string,
  info: DiagnosticInfo = DIAGNOSTIC_INFO,
): T {
  const fee = info.fee?.trim();
  const turnaround = info.turnaround?.trim();
  if (!fee && !turnaround) return page;

  const faqs = fee
    ? [
        ...page.faqs,
        {
          question: `How much is a ${vehicle} diagnostic at R Complete Auto Care?`,
          answer: `Our diagnostic fee is ${fee}. We explain the findings and give you an estimate before any repair is authorized.`,
        },
      ]
    : page.faqs;
  const timing = turnaround ? `${page.timing} Typical diagnostic turnaround: ${turnaround}.` : page.timing;
  return { ...page, faqs, timing };
}
