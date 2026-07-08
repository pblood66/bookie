import { Book } from "@/types/book";
import { BookSource } from "../book-source";

const fakeBooks: Book[] = [
  { id: '1', title: 'Dune', authors: ['Frank Herbert'], status: 'reading', coverUrl: '/placeholder.png', favorite: false },
  { id: '2', title: 'Project Hail Mary', authors: ['Andy Weir'], status: 'finished', favorite: true},
];

export class MockSource implements BookSource {
    async getAllBooks(): Promise<Book[]> {
        return fakeBooks;
    }
    async getBookById(id: string): Promise<Book | null> {
        return fakeBooks.find(b => b.id === id) ?? null;
    }
    async search(query: string): Promise<Book[]> {
        return fakeBooks.filter(b => b.title.toLowerCase().includes(query.toLowerCase()));
    }
    async GetMyReadingList(): Promise<Book[]> {
        return fakeBooks.filter(b => b.status === 'reading');
    }
    async updateStatus(id: string, status: Book["status"]): Promise<void> {
        const book = fakeBooks.find(b => b.id === id);
        if (book) book.status = status;
    }

}