import Spacer from "@/components/Spacer";
import ThemedButton from "@/components/ThemedButton";
import ThemedText from "@/components/ThemedText";
import ThemedTextInput from "@/components/ThemedTextInput";
import ThemeView from "@/components/ThemeView";
import { useBooks } from "@/context/bookContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Keyboard, StyleSheet, TouchableWithoutFeedback } from "react-native";
import Toast from "react-native-toast-message";

function Create() {
    const [title, setTitle] = useState<string>("");
    const [author, setAuthor] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const { createBook } = useBooks();

    async function handleCreateBook() {
        if (!title.trim() || !author.trim() || !description.trim()) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "Inputs are required",
            });
            return;
        }

        setLoading(true);
        try {
            await createBook({
                title,
                author,
                description,
            });
            Toast.show({
                type: "success",
                text1: "Success",
                text2: "Book created successfully",
            });
            setAuthor("");
            setDescription("");
            setTitle("");
            setLoading(false);
            router.replace("/books");
        } catch (error) {
            Toast.show({
                type: "error",
                text1: "Error",
                text2: "An error occurred",
            });
        }
    }

    return (
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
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

                <ThemedButton
                    style={styles.btn}
                    onPress={handleCreateBook}
                    disable={loading}
                >
                    <ThemedText>{loading ? "Savings...." : "Create"}</ThemedText>
                </ThemedButton>
            </ThemeView>
        </TouchableWithoutFeedback>
    );
}

export default Create;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        // alignItems: "center",
        padding: 30,
    },
    title: {
        fontSize: 34,
        fontWeight: "bold",
        textAlign: "center",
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
