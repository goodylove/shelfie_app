import React from "react";
import { account } from "../../lib/appwrite";
import { ID } from "react-native-appwrite";

const UserContext = React.createContext<any>(null);

const ContextProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [user, setUser] = React.useState<any>(null);
    const [authChecked, setAuthChecked] = React.useState(false);

    const login = async (email: string, password: string) => {
        // Implement login logic here
        try {
            await account.createEmailPasswordSession(email, password);
            const user = await account.get();
            setUser(user);
        } catch (error) { }
    };

    const register = async (name: string, email: string, password: string) => {
        // Implement registration logic here
        try {
            const result = await account.create({ userId: ID.unique(), name, email, password });
            await login(email, password);
        } catch (error) {
            throw error;
        }
    };

    const logout = async () => {
        try {
            await account.deleteSession("current");
            setUser(null);
        } catch (error) { }
    };



    async function getInitialUserValue() {
        try {
            const user = await account.get();
            setUser(user);
        } catch (error) {
            setUser(null);
        } finally {
            setAuthChecked(true);
        }
    }
    React.useEffect(() => {
        getInitialUserValue();
    }, []);


    return (
        <UserContext.Provider value={{ user, login, register, logout, authChecked }}>
            {children}
        </UserContext.Provider>
    );
};

export default ContextProvider



export const useUser = () => {
    const context = React.useContext(UserContext);
    if (!context) {
        throw new Error("useUser must be used within a UserProvider");
    }
    return context;

}