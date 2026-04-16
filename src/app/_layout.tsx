import ThemeView from "@/components/ThemeView";
import BookProvider from "@/context/bookContext";
import ContextProvider from "@/context/userContext";
import { Stack } from "expo-router";
import React from "react";
import { StatusBar } from "react-native";
import Toast from "react-native-toast-message";


export default function RootLayout() {


  return (
    <ContextProvider >
      <BookProvider>
        <StatusBar animated={true}
          backgroundColor="#61dafb"
          networkActivityIndicatorVisible={true}
        // barStyle={statusBarStyle}
        // showHideTransition={statusBarTransition}
        />
        <Stack   >

          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(dashboard)" options={{ headerShown: false }} />
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="screen" options={{ headerShown: false }} />

        </Stack>
      </BookProvider>
      <Toast position="top" />
    </ContextProvider >
  )
}

