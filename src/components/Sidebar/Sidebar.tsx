"use client"

import { Shelf } from "@/types/shelf";
import { Book, Bookmark, BookOpen, Check, Search, Star } from "lucide-react";
import { useState } from "react";
import { ShelfButton } from "./ShelfButton";
import { usePathname } from "next/navigation";


export const Sidebar = ({ shelves }: { shelves: Shelf[] }) => {
    const [query, setQuery] = useState('');
    const pathName = usePathname();

    return (
            <aside className="fixed top-0 left-0 h-screen w-64 justify-between border-r border-stone-200 bg-[#F3F0EB] py-3">
                <div >
                    <a className="flex text-lg font-bold px-4 py-3 items-center" href="http://localhost:3000">
                        <span className=" bg-[#B5652A] flex items-center rounded-md p-1">
                            <Book className=" text-[#F3F0EB]" />
                        </span>
                        <span className="ml-2">
                            Bookie
                        </span>
                    </a>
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
                    {shelves.map((shelf) => {

                        return <ShelfButton key={shelf.id} shelf={shelf} isActive={pathName === `/shelves/${shelf.id}`} href={`/shelves/${shelf.id}`} />
                    })}
                </nav>
            </aside>
    );
}