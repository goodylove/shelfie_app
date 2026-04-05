import Spacer from "@/components/Spacer"
import ThemedText from "@/components/ThemedText"
import ThemeView from "@/components/ThemeView"
import { StyleSheet } from "react-native"

function Create() {
    return (
        <ThemeView style={styles.container}>

            <ThemedText title={true} style={styles.title}>
                Add new book
            </ThemedText>

            <Spacer />

        </ThemeView>
    )
}

export default Create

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