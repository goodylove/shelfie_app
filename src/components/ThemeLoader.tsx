import { ActivityIndicator, useColorScheme } from "react-native";
import ThemeView from "./ThemeView";
import { Colors } from "@/constant/Colors";


const ThemedLoader = () => {

    const colorScheme = useColorScheme();
    // @ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <ThemeView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <ActivityIndicator size="large" color={theme.text} />
        </ThemeView>
    )
}

export default ThemedLoader;