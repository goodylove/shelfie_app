import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedText from "@/components/ThemedText";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemeView from "@/components/ThemeView";
import { Colors } from "@/constant/Colors";
import { useUser } from "@/context/userContext";

import { Link } from "expo-router";
import React from "react";
import { Keyboard, Pressable, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

function Register() {

    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [confirmPassword, setConfirmPassword] = React.useState("");
    const [error, setError] = React.useState<any>(null);
    const { register } = useUser();

    const handleRegister = async () => {
        setError(null);
        try {
            if (password !== confirmPassword) {
                console.error("Passwords do not match");
                return;
            }
            // console.log(name, email, password);
            await register(name, email, password);
            setName("");
            setEmail("");
            setPassword("");
            setConfirmPassword("");

        } catch (error) {
            const err = error instanceof Error ? error.message : "An unknown error occurred";
            const msg = err?.split(":")
            setError(msg ? msg[1] : err);
        }
    };
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemeView style={styles.container} safe={true}>
                <Spacer />
                <View style={styles.form}>

                    <ThemedText title={true} style={styles.title}>
                        Create an account
                    </ThemedText>

                    <ThemedText title={true} style={styles.subTitle}>
                        Start your reading journey
                    </ThemedText>
                    <Spacer height={40} />
                    <ThemedTextInput style={styles.input} placeholder="Enter your name" value={name} onChangeText={setName} />
                    <Spacer height={15} />
                    <ThemedTextInput style={styles.input} placeholder="Email address" keyboardType="email-address" value={email} onChangeText={setEmail} />
                    <Spacer height={15} />
                    <ThemedTextInput style={styles.input} placeholder="Password" secureTextEntry={true} value={password} onChangeText={setPassword} />
                    <Spacer height={15} />
                    <ThemedTextInput style={styles.input} placeholder="Confirm Password" secureTextEntry={true} value={confirmPassword} onChangeText={setConfirmPassword} />
                    <Spacer height={25} />
                    <ThemedButton onPress={handleRegister} style={{ width: 350, justifyContent: "center", alignItems: "center" }}>
                        <Text style={{ color: "#f2f2f2", textAlign: "center" }}>Register</Text>
                    </ThemedButton>
                    <Spacer height={40} />
                    {error && (
                        <View style={{ backgroundColor: '#FEE2E2', padding: 12, borderRadius: 10 }}>
                            <Text style={{ color: '#DC2626', fontSize: 13 }}>{error}</Text>
                        </View>
                    )}
                    <Link href="/login" style={{ alignSelf: "center" }}>
                        <ThemedText>Already have an account? Login</ThemedText>
                    </Link>
                </View>
            </ThemeView>
        </TouchableWithoutFeedback>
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
    form: {
        width: 350,
        justifyContent: "center",
        alignItems: "center",
    }
});
