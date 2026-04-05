import ThemeView from "@/components/ThemeView";
import { Stack } from "expo-router";
import React from "react";
import { StatusBar, StatusBarStyle } from "react-native";

const STYLES = ['default', 'dark-content', 'light-content'] as const;
const TRANSITIONS = ['fade', 'slide', 'none'] as const;
export default function RootLayout() {
  const [statusBarStyle, setStatusBarStyle] = React.useState<StatusBarStyle>(STYLES[0]);
  const [statusBarTransition, setStatusBarTransition] = React.useState(TRANSITIONS[0]);
  return (
    < >
      <StatusBar animated={true}
        backgroundColor="#61dafb"
        networkActivityIndicatorVisible={true}
      // barStyle={statusBarStyle}
      // showHideTransition={statusBarTransition}
      />
      <Stack   >

        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
        <Stack.Screen name="index" options={{ headerTitle: "Home" }} />

      </Stack>

    </ >
  )
}

