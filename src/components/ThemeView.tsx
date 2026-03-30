import { Colors } from "@/constant/Colors";
import { useColorScheme, View } from "react-native";

function ThemeView({ style, ...props }: { style?: any }) {
    const colorScheme = useColorScheme();
    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;
    return (
        <View style={[{ backgroundColor: theme.background, }, style]} {...props} />
    )
}