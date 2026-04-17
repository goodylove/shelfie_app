import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedLogo from "@/components/ThemedLogo";
import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { Colors } from "@/constant/Colors";
import { Background } from "@react-navigation/elements";
import { Link, useRouter } from "expo-router";
import { Text, View, StyleSheet, useColorScheme } from "react-native";

export default function HomeScreen() {
    const router = useRouter()

    return (
        <ThemeView style={styles.container}>
            <ThemedText title={true} style={styles.title}>
                <Text style={styles.title}>Shelfie</Text>
            </ThemedText>
            <Spacer height={30} />
            <ThemedLogo style={{ width: 200, height: 100 }} />
            <Spacer height={40} />
            <ThemedText style={styles.subTitle}>
                <Text style={styles.subTitle}>Your personal reading companion </Text>
            </ThemedText>
            <Spacer height={30} />
            <ThemedButton style={styles.btn} onPress={() => router.replace('/login')}>
                <ThemedText>Get Started</ThemedText>
            </ThemedButton>
        </ThemeView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
    },
    title: {
        fontSize: 34,
        fontWeight: "bold",
        marginBottom: 20,

        textTransform: "capitalize",
    },
    subTitle: {
        fontSize: 14,
        fontWeight: "normal",
    },
    btn: {
        width: 200,
        textAlign: "center",
        flexDirection: "row",
        justifyContent: "center",
    },
    link: {
        fontSize: 16,
        color: "blue",
        textDecorationLine: "underline",
        // backgroundColor:Colors.
    },
});
