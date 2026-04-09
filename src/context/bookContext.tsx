import { createContext, useState } from "react";

interface Books {
    title: string;
    author: string
    description: string;
    userId: string
}

const useBookContext = createContext(null);




function BookContextProvider({ children }: { children: React.ReactNode }) {
    const [books, setBooks] = useState<Books[]>([]);


    

    return (
        <useBookContext.Provider value={null}>
            {children}
        </useBookContext.Provider>
    )

}


export default BookContextProvider;