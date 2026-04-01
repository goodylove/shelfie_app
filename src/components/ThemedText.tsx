import { Colors } from "@/constant/Colors";
import { useColorScheme, View, ViewProps } from "react-native";

function ThemedText({ title = false, style, ...props }: ViewProps & { style?: any, title?: boolean }) {
    const colorScheme = useColorScheme();
    const themeColor = Colors[colorScheme || "light"];

    const textColor = title ? themeColor.title : themeColor.text;
    return (
        <View style={[{ color: textColor }, style,]} {...props} />
    )
}

export default ThemedText