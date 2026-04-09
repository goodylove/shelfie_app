import { useRouter } from "expo-router";
import React from "react";

import { useUser } from "@/context/userContext";
import { Text } from "react-native";
import ThemedLoader from "../ThemeLoader";

const GuestOnly = ({ children }: { children: React.ReactNode }) => {
    const { user, authChecked } = useUser();
    const router = useRouter();

    React.useEffect(() => {
        if (authChecked && user !== null) {
            router.replace("/profile");
            // redirect to profile page
        }
    }, [user, authChecked]);

    if (!authChecked || user) {
        return <ThemedLoader />
    }

    return children;
};

export default GuestOnly;
