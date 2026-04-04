import Spacer from "@/components/Spacer"
import ThemedText from "@/components/ThemedText"
import ThemeView from "@/components/ThemeView"
import { StyleSheet } from "react-native"

function Books() {
    return (
        <ThemeView style={styles.container}>

            <ThemedText title={true} style={styles.title}>
                Books
            </ThemedText>

            <Spacer />

        </ThemeView>
    )
}

export default Books

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",

    },
    title: {
        fontSize: 34,
        fontWeight: "bold",
    }
})