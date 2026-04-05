import Spacer from "@/components/Spacer"
import ThemedText from "@/components/ThemedText"
import ThemeView from "@/components/ThemeView"
import { StyleSheet } from "react-native"
import Create from "./create"

function Profile() {
    return (
        <ThemeView style={styles.container}>

            <ThemedText title={true} style={styles.title}>
                Your email
            </ThemedText>

            <Spacer />
            <ThemedText title={true} style={styles.title}>
                Time to start reading some books
            </ThemedText>
        </ThemeView>
    )
}

export default Profile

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