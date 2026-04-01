import { Colors } from "@/constant/Colors";
import { useColorScheme, View } from "react-native";

function ThemeView({ style, ...props }: { style?: any, children?: React.ReactNode }) {
    const colorScheme = useColorScheme();
    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;
    console.log("theme", theme)
    return (
        <View style={[{ backgroundColor: theme.background }, style]} {...props} />
    )
}
export default ThemeView;