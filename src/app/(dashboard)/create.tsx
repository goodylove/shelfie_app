import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedText from "@/components/ThemedText";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemeView from "@/components/ThemeView";
import { useState } from "react";
import { StyleSheet } from "react-native";

function Create() {
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    return (
        <ThemeView style={styles.container}>
            <ThemedText title={true} style={styles.title}>
                Add new book
            </ThemedText>

            <Spacer height={100} />
            <ThemedTextInput
                style={styles.input}
                placeholder="Title"
                value={title}
                onChangeText={setTitle}
            />
            <Spacer height={20} />
            <ThemedTextInput
                style={styles.input}
                placeholder="Author"
                value={author}
                onChangeText={setAuthor}
            />
            <Spacer height={20} />
            <ThemedTextInput
                style={styles.input}
                placeholder="Description"
                value={description}
                onChangeText={setDescription}
                multiline={true}
            />
            <Spacer height={45} />

            <ThemedButton style={styles.btn}>
                <ThemedText>Create</ThemedText>
            </ThemedButton>
        </ThemeView>
    );
}

export default Create;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        // alignItems: "center",
        padding: 30
    },
    title: {
        fontSize: 34,
        fontWeight: "bold",
        textAlign: "center"
    },
    input: {
        // width: 350,
        color: "#fff",
    },
    btn: {

        textAlign: "center",
        flexDirection: "row",
        justifyContent: "center",
    },
});
