import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedLogo from "@/components/ThemedLogo";
import ThemedText from "@/components/ThemedText";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemeView from "@/components/ThemeView";
import userStore from "@/store/UserStore";
import { Link } from "expo-router";
import React from "react";
import { Keyboard, StyleSheet, Text, TouchableWithoutFeedback, View } from "react-native";

function Login() {
    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");


    const { login, user } = userStore();
    const handleLogin = () => {
        login(email, password);
    };

    console.log("user", user)
    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
            <ThemeView style={styles.container}>
                <ThemedLogo style={{ width: 100, height: 50 }} />
                <Spacer height={20} />

                <ThemedText title={true} style={styles.title}>
                    Welcome back!
                </ThemedText>
                <Spacer height={40} />

                <View>
                    <ThemedTextInput style={styles.input} placeholder="Email address" keyboardType="email-address" value={email} onChangeText={setEmail} />
                    <Spacer height={15} />
                    <ThemedTextInput style={styles.input} placeholder="Password" secureTextEntry={true} value={password} onChangeText={setPassword} />
                    <Link
                        href="/forgot-password"
                        style={{ marginTop: 4, alignSelf: "flex-end" }}
                    >
                        <ThemedText style={{ fontSize: 14 }}>
                            Forgot your password?
                        </ThemedText>
                    </Link>
                    <Spacer height={17} />
                    <ThemedButton
                        onPress={handleLogin}
                        style={{ width: 350, justifyContent: "center", alignItems: "center" }}
                    >
                        <Text style={{ color: "#f2f2f2" }}>Login</Text>
                    </ThemedButton>
                </View>

                <Spacer height={40} />
                <Link href="/register">
                    <ThemedText>Don't have an account? Register</ThemedText>
                </Link>
            </ThemeView>
        </TouchableWithoutFeedback>
    );
}
export default Login;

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
    input: {
        width: 350,
        color: "#fff",
    },
});
