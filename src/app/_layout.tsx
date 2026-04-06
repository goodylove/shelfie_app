import ThemeView from "@/components/ThemeView";
import { Stack } from "expo-router";
import React from "react";
import { StatusBar } from "react-native";


export default function RootLayout() {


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

