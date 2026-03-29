import { Colors } from "@/constant/Colors";
import { useColorScheme, View } from "react-native";

function ThemeView() {
    const colorScheme = useColorScheme();
    const theme = Colors[colorScheme as keyof typeof Colors] ?? Colors.light;
    return (
        <View>
        </ View>
    )
}