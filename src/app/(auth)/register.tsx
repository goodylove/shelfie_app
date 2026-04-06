import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedText from "@/components/ThemedText";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemeView from "@/components/ThemeView";
import { Colors } from "@/constant/Colors";
import { Link } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

function Register() {
    const handleRegister = () => {
        console.log("Register");
    };
    return (
        <ThemeView style={styles.container} safe={true}>
            <Spacer />
            <View>

                <ThemedText title={true} style={styles.title}>
                    Create an account
                </ThemedText>

                <ThemedText title={true} style={styles.subTitle}>
                    Start your reading journey
                </ThemedText>
                <Spacer height={40} />
                <ThemedTextInput style={styles.input} placeholder="Enter your name" />
                <Spacer height={15} />
                <ThemedTextInput style={styles.input} placeholder="Email address" keyboardType="email-address" />
                <Spacer height={15} />
                <ThemedTextInput style={styles.input} placeholder="Password" secureTextEntry={true} />
                <Spacer height={15} />
                <ThemedTextInput style={styles.input} placeholder="Confirm Password" secureTextEntry={true} />
                <Spacer height={25} />
                <ThemedButton onPress={handleRegister}>
                    <Text style={{ color: "#f2f2f2", textAlign: "center" }}>Register</Text>
                </ThemedButton>
                <Spacer height={40} />
                <Link href="/login" style={{ alignSelf: "center" }}>
                    <ThemedText>Already have an account? Login</ThemedText>
                </Link>
            </View>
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
    subTitle: {
        fontSize: 12,
        fontWeight: "normal",
    },
    input: {
        width: 350,
        color: "#fff",
    },
});
