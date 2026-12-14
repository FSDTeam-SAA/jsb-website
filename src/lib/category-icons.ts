import {
  BadgeDollarSign,
  Building2,
  FileSearch,
  FileText,
  Handshake,
  House,
  HouseHeart,
  HousePlus,
  Landmark,
  Scale,
  type LucideIcon,
} from "lucide-react";

const categoryIconMatchers: Array<{ match: string[]; icon: LucideIcon }> = [
  { match: ["pre-foreclosure", "preforeclosure"], icon: HousePlus },
  { match: ["foreclosure"], icon: Building2 },
  { match: ["reo", "bank owned", "bank-owned"], icon: House },
  { match: ["tax"], icon: BadgeDollarSign },
  { match: ["probate"], icon: FileText },
  { match: ["debt"], icon: Handshake },
  { match: ["bankruptcy"], icon: Scale },
  { match: ["mortgage"], icon: Landmark },
  { match: ["short sale"], icon: HouseHeart },
];

/** Returns a representative Lucide icon for a lead category name. */
export function iconForCategory(name: string): LucideIcon {
  const normalized = name.trim().toLowerCase();
  const matched = categoryIconMatchers.find(({ match }) =>
    match.some((keyword) => normalized.includes(keyword)),
  );
  return matched?.icon ?? FileSearch;
}
