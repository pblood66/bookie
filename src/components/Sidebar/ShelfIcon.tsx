import { Shelf } from "@/types/shelf"

export interface ShelfProps { 
    shelf: Shelf,
    isActive: boolean
    setActive: (shelfId: string) => void;
}

export const ShelfIcon = (props: ShelfProps) => {
    return (
        <button key={props.shelf.id} onClick={() => props.setActive(props.shelf.id)}>
            {props.shelf.label}
        </button>
    );
}