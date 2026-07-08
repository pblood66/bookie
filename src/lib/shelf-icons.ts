// lib/shelf-icons.ts — lives on the client side, imported only by Sidebar
import { Book, BookOpen, Bookmark, Check, Star } from "lucide-react";

export const shelfIcons: Record<string, React.ElementType> = {
  all: Book,
  reading: BookOpen,
  want: Bookmark,
  read: Check,
  favorites: Star,
};