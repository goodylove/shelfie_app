// import { create } from "zustand";
// import { account } from "../../lib/appwrite";
// import { ID } from "react-native-appwrite";

// interface User {
//     id: string;
//     name: string;
//     email: string;
//     password: string;
// }

// interface UserStore {
//     user: User | null;
//     setUser: (user: User | null) => void;
//     login: (email: string, password: string) => void;
//     register: (name: string, email: string, password: string) => void;
// }

// const initialState: UserStore = {
//     user: null,
//     setUser: () => { },
//     login: () => { },
//     register: () => { },
// };

// const userStore = create<UserStore>((set, get) => ({
//     ...initialState,
//     login: async (email, password) => {
//         try {
//             await account.createEmailPasswordSession(email, password,);
//             const user = await account.get();
//             set({
//                 user: { id: user.$id, name: user.name, email: user.email, password },
//             });
//         } catch (error) {
//             console.error("Login failed:", error);
//         }
//     },
//     register: async (name, email, password) => {
//         try {
//             await account.create({ userId: ID.unique(), name, email, password });
//             get().login(email, password);
//             // set({ user: { id: ID.unique(), name, email, password } });
//         } catch (error) {
//             console.log(error)
//         }
//     },
// }));

// export default userStore;