import Spacer from "@/components/Spacer"
import ThemedText from "@/components/ThemedText"
import ThemeView from "@/components/ThemeView"
import { Link } from "expo-router"
import { StyleSheet } from "react-native"

function Login() {
    return (
        <ThemeView style={styles.container}>
            <Spacer />

            <ThemedText title={true} style={styles.title}>
                Login
            </ThemedText>
            <Spacer height={40} />
            <Link href="/register">
                <ThemedText>
                    Don't have an account? Register
                </ThemedText>
            </Link>

        </ThemeView>
    )
}
export default Login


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