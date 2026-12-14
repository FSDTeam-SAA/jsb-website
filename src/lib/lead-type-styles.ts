const leadTypeMatchers: Array<{ match: string[]; className: string }> = [
  // Match Pre-Foreclosure before Foreclosure since both contain "foreclosure".
  {
    match: ["pre-foreclosure", "preforeclosure"],
    className: "bg-[#fff2dd] text-[#ca8a04]",
  },
  {
    match: ["foreclosure"],
    className: "bg-[#ffe9ed] text-[#fb5570]",
  },
  {
    match: ["reo", "bank owned", "bank-owned"],
    className: "bg-[#eee8ff] text-[#6d42d8]",
  },
  {
    match: ["bankruptcy"],
    className: "bg-[#dff8f7] text-[#09a6a0]",
  },
  {
    match: ["tax"],
    className: "bg-[#fbeaf9] text-[#cb4fbe]",
  },
  {
    match: ["debt"],
    className: "bg-[#e0f2fe] text-[#0284c7]",
  },
  {
    match: ["probate"],
    className: "bg-[#e6f9ef] text-[#0f9f58]",
  },
  {
    match: ["mortgage"],
    className: "bg-[#ffedd5] text-[#ea580c]",
  },
  {
    match: ["short sale"],
    className: "bg-[#e0f7fa] text-[#0e7490]",
  },
];

const fallbackPalette = [
  "bg-[#e0f2fe] text-[#0369a1]",
  "bg-[#e6f9ef] text-[#0f9f58]",
  "bg-[#ffedd5] text-[#c2410c]",
  "bg-[#fae8ff] text-[#a21caf]",
  "bg-[#fef3c7] text-[#b45309]",
  "bg-[#ede9fe] text-[#5b21b6]",
];

/** Returns consistent background and text color classes for a lead type badge. */
export function leadTypeBadgeClass(categoryName?: string | null): string {
  const normalized = categoryName?.trim().toLowerCase() ?? "";
  if (!normalized) return "bg-[#edf2f7] text-[#475467]";

  const matched = leadTypeMatchers.find(({ match }) =>
    match.some((keyword) => normalized.includes(keyword)),
  );
  if (matched) return matched.className;

  let hash = 0;
  for (let i = 0; i < normalized.length; i += 1) {
    hash = (hash * 31 + normalized.charCodeAt(i)) >>> 0;
  }
  return fallbackPalette[hash % fallbackPalette.length];
}
