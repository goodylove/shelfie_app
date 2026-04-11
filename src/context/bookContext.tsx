import { createContext, useState } from "react";
import { databases } from "../../lib/appwrite";




interface BookContextType {
    books: Books[];
    createBook: (book: Books) => Promise<void>;
    getBooks: () => Promise<void>;
    getBookById: (bookId: string) => Promise<void>;
    updateBook: (bookId: string, updatedBook: Books) => Promise<void>; 
    deleteBook: (bookId: string) => Promise<void>;
}
interface Books {
    title: string;
    author: string
    description: string;
    userId: string
}

const BookContext = createContext<BookContextType | null>(null);




function BookProvider({ children }: { children: React.ReactNode }) {
    const [books, setBooks] = useState<Books[]>([]);

    async function createBook(book: Books) {

        try {
            // const newBook = await databases.createDocument("id","")
            
        } catch (error) {
            
        }
     }

    async function getBooks() { }

    async function getBookById() { }
    async function updateBook(bookId: string, updatedBook: Books) { }

    async function deleteBook(bookId: string) { }



    return (
        <BookContext.Provider value={{ books, createBook, getBooks, getBookById, updateBook, deleteBook }}>
            {children}
        </BookContext.Provider>
    )

}


export default BookProvider;


export const useBooks = () => {
    const context = createContext(BookContext);
    if (!context) {
        throw new Error("useBooks must be used within a BookProvider");
    }
    return context;
}
