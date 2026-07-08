"use client"

import { Shelf } from "@/types/shelf";
import { Book, Bookmark, BookOpen, Check, Search, Star } from "lucide-react";
import { useState } from "react";
import { ShelfButton } from "./ShelfButton";

const defaultShelves: Shelf[] = [
    { id: 'all', label: 'All Books', count: 45, icon: Book },
    { id: 'reading', label: 'Currently Reading', count: 5, icon: BookOpen },
    { id: 'want', label: 'Want to Read', count: 15, icon: Bookmark },
    { id: 'read', label: 'Read', count: 20, icon: Check },
    { id: 'favorites', label: 'Favorites', count: 5, icon: Star },

]

export const Sidebar = ({shelves = defaultShelves}) => {
    const [query, setQuery] = useState('');
    const [activeShelf, setActiveShelf] = useState('all');
    return (
        <aside className="fixed top-0 left-0 h-screen w-l justify-between border-r border-stone-200 bg-[#F3F0EB] py-3">
            <div className="flex text-lg font-bold px-4 py-3 items-center">
                <span className=" bg-[#B5652A] flex items-center rounded-md p-1">
                    <Book className=" text-[#F3F0EB]"/>    
                </span> 
                <span className="ml-2">
                    Bookie 
                </span>
                
            </div>

            <div className="relative mb-6 px-2">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                <input
                    className="w-full rounded-lg border border-stone-200 bg-white py-2 pl-9 pr-3 text-sm text-stone-700 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search shelves..."
                />
            </div>

            <div className="px-4">Library</div>

            <nav className="flex flex-col gap-0.5 py-2">
                {shelves.map ((shelf) => {
                    const active = shelf.id === activeShelf;

                    return <ShelfButton key={shelf.id} shelf={shelf} isActive={active} setActive={setActiveShelf} />
                })}
            </nav>
        </aside>
    );
}