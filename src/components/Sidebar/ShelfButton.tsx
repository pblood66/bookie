import { Shelf } from "@/types/shelf"

export interface ShelfButtonProps {
    shelf: Shelf,
    isActive: boolean
    setActive: (shelfId: string) => void;
}

export const ShelfButton = (props: ShelfButtonProps) => {
    const Icon = props.shelf.icon;

    return (
        <button key={props.shelf.id} onClick={() => props.setActive(props.shelf.id)} className={["group flex items-center w-full gap-5 py-1 pl-3 pr-4 text-sm transition-colors",
            props.isActive
                ? 'border-l-2 border-[#B5652A] bg-[#FDF4ED] font-medium text-[#B5652A]'
                : 'border-l-2 border-transparent text-stone-600 hover:bg-stone-200/50'].join(' ')}>
            <Icon className={props.isActive ? 'text-[#B5652A]' : 'text-stone-400'} />

            <span className="flex-1 text-left">{props.shelf.label}</span>
            <span className={props.isActive ? 'text-[#B5652A]' : 'text-stone-400'}>
                {props.shelf.count}
            </span>

        </button>
    );
}