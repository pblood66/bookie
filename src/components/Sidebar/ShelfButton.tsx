import Link from "next/link";
import { Shelf } from "@/types/shelf";
import { shelfIcons } from "@/lib/shelf-icons";

export interface ShelfButtonProps {
  shelf: Shelf;
  isActive: boolean;
  href: string;
}

export const ShelfButton = ({ shelf, isActive, href }: ShelfButtonProps) => {
  const Icon = shelfIcons[shelf.id]

  return (
    <Link
      href={href}
      className={[
        "group flex items-center w-full gap-5 py-1 pl-3 pr-4 text-sm transition-colors",
        isActive
          ? "border-l-2 border-[#B5652A] bg-[#FDF4ED] font-medium text-[#B5652A]"
          : "border-l-2 border-transparent text-stone-600 hover:bg-stone-200/50",
      ].join(" ")}
    >
      <Icon className={isActive ? "text-[#B5652A]" : "text-stone-400"} />
      <span className="flex-1 text-left">{shelf.label}</span>
      <span className={isActive ? "text-[#B5652A]" : "text-stone-400"}>{shelf.count}</span>
    </Link>
  );
};