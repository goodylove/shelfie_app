import Spacer from "@/components/Spacer"
import ThemedText from "@/components/ThemedText"
import ThemeView from "@/components/ThemeView"
import { StyleSheet } from "react-native"
import Create from "./create"
import { useUser } from "@/context/userContext"
import ThemedButton from "@/components/ThemedButton"

function Profile() {

    const { user, logout } = useUser();
    return (
        <ThemeView style={styles.container}>

            <ThemedText title={true} style={styles.title}>
                {user?.name ? `Welcome, ${user.name}!` : "Welcome to Shelfie!"}
            </ThemedText>

            <Spacer />
            <ThemedText title={true} style={styles.title}>
                Time to start reading some books
            </ThemedText>

            <Spacer />
            <ThemedButton>
                <ThemedText onPress={logout} style={{ color: "#f2f2f2" }}>Logout</ThemedText>
            </ThemedButton>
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