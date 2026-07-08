import { Book } from "@/types/book";

export const BookCard = (book: Book) => {
    return (
        <div>
            {book.title}
        </div>
    );
}