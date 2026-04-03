import ThemeView from "@/components/ThemeView";
import { Stack } from "expo-router";
import React from "react";

import { StatusBar } from "expo-status-bar";

export default function AuthLayout() {
    return (
        <>
            <StatusBar />
            <Stack screenOptions={{ headerShown: false, animation: "none" }} />
        </>
    );
}
