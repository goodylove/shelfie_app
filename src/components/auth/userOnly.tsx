import { useRouter } from "expo-router";
import React from "react";

import { useUser } from "@/context/userContext";
import { Text } from "react-native";
import ThemedLoader from "../ThemeLoader";


const UserOnly = ({ children }: { children: React.ReactNode }) => {

    const { user, authChecked } = useUser();
    const router = useRouter();

    React.useEffect(() => {

        if (authChecked && user === null) {
            router.replace("/login")
            // redirect to login page

        }

    }, [user, authChecked])

    if (!authChecked || !user) {
        return <ThemedLoader />
    }

    return children

}


export default UserOnly;