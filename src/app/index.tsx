import Spacer from "@/components/Spacer";
import ThemedLogo from "@/components/ThemedLogo";
import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { Link } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Home() {
  return (
    <ThemeView style={styles.container} >
      <ThemedLogo style={{ width: 200, height: 100 }} />
      <ThemedText title={true} style={styles.title} >
        <Text style={styles.title} >Number 1</Text>
      </ThemedText>
      <Spacer />
      <ThemedText style={styles.subTitle} >
        <Text style={styles.subTitle} >Reading list </Text>
      </ThemedText>
      <Spacer />
      <Link style={styles.link} href="/login">Login</Link>
      <Spacer />
      <Link style={styles.link} href="/register" >Register</Link>
      <Spacer />
      <Link style={styles.link} href="/profile" >Profile</Link>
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subTitle: {
    fontSize: 18,
    fontWeight: "bold",

  },
  link: {
    fontSize: 16,
    color: "blue",
    textDecorationLine: "underline",

  }

});
