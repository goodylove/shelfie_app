import { useRouter } from "expo-router";
import React from "react";

import { useUser } from "@/context/userContext";
import { Text } from "react-native";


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
        return <Text>Loading</Text>
    }

    return children

}


export default UserOnly;