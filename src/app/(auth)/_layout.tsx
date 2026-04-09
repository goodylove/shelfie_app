import ThemeView from "@/components/ThemeView";
import { Stack } from "expo-router";
import React from "react";

import { StatusBar } from "expo-status-bar";
import GuestOnly from "@/components/auth/guestOnly";

export default function AuthLayout() {
    return (
        <GuestOnly>
            <StatusBar />
            <Stack screenOptions={{ headerShown: false, animation: "none" }} />
        </GuestOnly>
    );
}
