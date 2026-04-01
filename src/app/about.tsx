import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { Text, View } from "react-native";


function About() {
    return (
        <ThemeView>
            <ThemedText title={true}> About page </ThemedText>
            <ThemedText > This is the about page of the app </ThemedText>
        </ThemeView>
    )
}
export default About;