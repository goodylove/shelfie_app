import { Colors } from "@/constant/Colors";
import { StyleSheet, useColorScheme, View } from "react-native";

function ThemeCard({ style, ...props }: { style?: any }) {
    const colorScheme = useColorScheme();
    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;

    return (
        <View style={[{ backgroundColor: theme.uiBackground }, styles.card, style]} {...props} />
    )
}
export default ThemeCard;


const styles = StyleSheet.create({
    card: {
        padding: 10,
        borderRadius: 10,
    }
})