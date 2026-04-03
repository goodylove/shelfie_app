import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { Colors } from "@/constant/Colors";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text } from "react-native";

function Register() {
    const handleRegister = () => {
        console.log("Register");
    };
    return (
        <ThemeView style={styles.container}>
            <Spacer />

            <ThemedText title={true} style={styles.title}>
                Register
            </ThemedText>
            <Spacer height={40} />
            <ThemedButton onPress={handleRegister}>
                <Text style={{ color: "#f2f2f2" }}>Register</Text>
            </ThemedButton>
            <Spacer height={40} />
            <Link href="/login">
                <ThemedText>Already have an account? Login</ThemedText>
            </Link>
        </ThemeView>
    );
}
export default Register;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 34,
        fontWeight: "bold",
    },
});
