import { Book } from "@/types/book";
import { MockSource } from "./sources/mock";

export interface BookSource {
    getAllBooks(): Promise<Book[]>;
    search(query: string): Promise<Book[]>;
    getBookById(id: string): Promise<Book | null>;
    GetMyReadingList(): Promise<Book[]>;
    updateStatus(id: string, status: Book['status']): Promise<void>;
}

export const bookSource: BookSource = new MockSource();