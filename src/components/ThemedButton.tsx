import { Colors } from "@/constant/Colors";
import { Pressable, StyleSheet } from "react-native";

function ThemedButton({ style, ...props }: any) {
    return (
        // <Pressable style={({ pressed }) => [styles.btn, pressed && styles.Pressed, style]} {...props} />
        <Pressable
            style={[styles.btn, style]}
            {...props}
        />


    )
}
export default ThemedButton

const styles = StyleSheet.create({
    btn: {
        backgroundColor: Colors.primary,
        padding: 15,
        borderRadius: 10,

        // justifyContent: "center",
        // alignItems: "center",


    },
    Pressed: {
        opacity: 1,
    }
})