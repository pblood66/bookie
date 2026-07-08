export interface Book {
    id: string;
    title: string;
    authors: string[];
    coverUrl?: string;
    description?: string;
    status?: 'want-to-read' | 'reading' | 'finished';
    favorite: boolean;
}