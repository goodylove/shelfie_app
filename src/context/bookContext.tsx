import React, { createContext, useContext, useState } from "react";
import { databases, client } from "../../lib/appwrite";
import { ID, Permission, Query, Role } from "react-native-appwrite";
import { useUser } from "./userContext";



const dataBaseId = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID
const collectionId = process.env.EXPO_PUBLIC_APPWRITE_BOOKS_COLLECTION_ID
interface BookContextType {
  books: Books[];
  createBook: (book: Books) => Promise<void>;
  getBooks: () => Promise<void>;
  getBookById: (bookId: string) => Promise<any>;
  updateBook: (bookId: string, updatedBook: Books) => Promise<void>;
  deleteBook: (bookId: string) => Promise<any>;
}
interface Books {
  title: string;
  author: string;
  description: string;
  id?: string
}

const BookContext = createContext<BookContextType | null>(null);

function BookProvider({ children }: { children: React.ReactNode }) {
  const [books, setBooks] = useState<any>([]);
  const { user } = useUser();

  async function createBook(book: Books) {
    try {
      const newBook = await databases.createDocument({
        databaseId: dataBaseId ?? "",
        collectionId: collectionId ?? "",
        documentId: ID.unique(),
        data: { ...book, userId: user.$id },
        permissions: [
          Permission.read(Role.user(user.$id)),
          Permission.update(Role.user(user.$id)),
          Permission.delete(Role.user(user.$id)),
        ],
      });
    } catch (error) {
      throw error;
    }
  }

  async function getBooks() {
    try {
      const res = await databases.listDocuments({
        databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID ?? "",
        collectionId:
          process.env.EXPO_PUBLIC_APPWRITE_BOOKS_COLLECTION_ID ?? "",
        queries: [Query.equal("userId", user.$id)],
      });

      setBooks(res.documents);
      console.log(books);
    } catch (error) {
      console.log(error);
    }
  }

  //@ts-ignore
  async function getBookById(id) {


    try {
      const getBook = await databases.getDocument({
        databaseId: dataBaseId ?? "",
        collectionId: collectionId ?? "",
        documentId: id
      })
      return getBook
    } catch (error) {
      throw error

    }
  }
  async function updateBook(bookId: string, updatedBook: Books) { }

  async function deleteBook(bookId: string) {

    try {
      await databases.deleteDocument({
        databaseId: dataBaseId ?? "",
        collectionId: collectionId ?? "",
        documentId: bookId
      })
      // return getBook
    } catch (error) {
      throw error

    }
  }

  React.useEffect(() => {
    // @ts-ignore
    let unsubscribe;
    const channel = `databases.${dataBaseId}.collections.${collectionId}.documents`
    if (!user) {
      setBooks([]);
      return;
    }

    (async () => {
      await getBooks();
      // @ts-ignore
      unsubscribe = client.subscribe(channel, (response) => {
        const { payload, events } = response

        if (events[0].includes('create')) {
          // @ts-ignore
          setBooks((prevBooks) => [...prevBooks, payload])
        }

        if (events[0].includes('delete')) {
          // @ts-ignore
          setBooks((prevBooks) => prevBooks.filter(b => b.$id !== payload.$id));
        }
      })
    })();


    return () => {
      // @ts-ignore
      if (unsubscribe) unsubscribe()
    }
  }, [user]);
  return (
    <BookContext.Provider
      value={{
        books,
        createBook,
        getBooks,
        getBookById,
        updateBook,
        deleteBook,
      }}
    >
      {children}
    </BookContext.Provider>
  );
}

export default BookProvider;

export const useBooks = () => {
  const context = useContext(BookContext);
  if (!context) {
    throw new Error("useBooks must be used within a BookProvider");
  }
  return context;
};
