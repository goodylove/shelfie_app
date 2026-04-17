import React from "react";
import { Stack, Tabs } from "expo-router";
import { useColorScheme } from "react-native";
import { Colors } from "@/constant/Colors";
import { Ionicons } from "@expo/vector-icons";
import UserOnly from "@/components/auth/userOnly";

const DashboardLayout = () => {
    const colorScheme = useColorScheme();
    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;
    return (
        <UserOnly>
            <Tabs
                screenOptions={{
                    headerShown: false,
                    tabBarStyle: {
                        backgroundColor: theme.navBackground,

                        paddingTop: 10,
                        height: 90,
                    },
                    tabBarActiveTintColor: theme.iconColorFocused,
                    tabBarInactiveTintColor: theme.iconColor,
                }}
            >
                <Tabs.Screen
                    name="profile"
                    options={{
                        tabBarLabel: "Profile",
                        tabBarIcon: ({ focused }) => (
                            <Ionicons
                                name={focused ? "person" : "person-outline"}
                                size={24}
                                color={focused ? theme.iconColorFocused : theme.iconColor}
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="books"
                    options={{
                        tabBarLabel: "Books",
                        tabBarIcon: ({ focused }) => (
                            <Ionicons
                                name={focused ? "book" : "book-outline"}
                                size={24}
                                color={focused ? theme.iconColorFocused : theme.iconColor}
                            />
                        ),
                    }}
                />

                <Tabs.Screen
                    name="create"
                    options={{
                        tabBarLabel: "Create",
                        tabBarIcon: ({ focused }) => (
                            <Ionicons
                                name={focused ? "create" : "create-outline"}
                                size={24}
                                color={focused ? theme.iconColorFocused : theme.iconColor}
                            />
                        ),
                    }}
                />



                <Tabs.Screen
                    name="books/[id]"
                    options={{ href: null }}
                />
            </Tabs>




        </UserOnly >
    );
};

export default DashboardLayout;
