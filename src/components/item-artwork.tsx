import {
  BookOpen, BriefcaseBusiness, CreditCard, KeyRound, Shirt, Smartphone,
  Sparkles, Watch, Waves, type LucideIcon,
} from "lucide-react";
import type { CampusItem, ItemCategory } from "@/lib/types";

const categoryIcons: Record<ItemCategory, LucideIcon> = {
  Electronics: Smartphone,
  "Documents and ID Cards": CreditCard,
  Bags: BriefcaseBusiness,
  "Books and Stationery": BookOpen,
  Clothing: Shirt,
  Accessories: Watch,
  Keys: KeyRound,
  "Water Bottles": Waves,
  Other: Sparkles,
};

export function ItemArtwork({ item, className = "" }: { item: Pick<CampusItem, "category" | "title">; className?: string }) {
  const Icon = categoryIcons[item.category];
  return (
    <div className={`item-art ${className}`} data-artwork={item.category} role="img" aria-label={`Illustration for ${item.title}`}>
      <div className="relative grid size-[5.5rem] place-items-center rounded-[1.75rem] border border-white/60 bg-card/80 shadow-xl shadow-primary/10 backdrop-blur-sm">
        <Icon className="size-10 text-primary" strokeWidth={1.6} />
        <span className="absolute -right-2 -top-2 grid size-7 place-items-center rounded-full border border-border bg-background text-campus-blue shadow-sm"><Sparkles className="size-3.5" /></span>
      </div>
    </div>
  );
}