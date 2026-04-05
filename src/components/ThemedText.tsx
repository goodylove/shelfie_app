import { Colors } from "@/constant/Colors";
import { Text, TextProps, useColorScheme, } from "react-native";

function ThemedText({ title = false, style, ...props }: TextProps & { style?: any, title?: boolean }) {
    const colorScheme = useColorScheme();
    const themeColor = Colors[colorScheme || "light"];

    const textColor = title ? themeColor.title : themeColor.text;
    return (
        <Text style={[{ color: textColor }, style,]} {...props} />
    )
}

export default ThemedText