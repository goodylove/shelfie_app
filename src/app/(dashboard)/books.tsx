

import Spacer from "@/components/Spacer";
import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { Colors } from "@/constant/Colors";
import { useBooks } from "@/context/bookContext";
import { Ionicons } from "@expo/vector-icons";
import { Link, router } from "expo-router";
import { FlatList, Pressable, StyleSheet, useColorScheme, View } from "react-native";

function Books() {
    const colorScheme = useColorScheme();
    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;
    const { books } = useBooks();

    if (books?.length < 1) {
        return (
            <ThemeView style={styles.container} safe={true}>
                <View style={styles.emptyContainer}>
                    <Ionicons name="book-outline" size={80} color={Colors.primary} />
                    <ThemedText style={styles.emptyTitle}>No books yet</ThemedText>
                    <ThemedText style={styles.emptySubtitle}>
                        Start your reading journey by adding your first book
                    </ThemedText>
                    <Link href="/create" style={styles.emptyButton}>
                        <Ionicons name="add" size={20} color="#fff" />
                        <ThemedText style={styles.emptyButtonText}>Add a book</ThemedText>
                    </Link>
                </View>
            </ThemeView>
        )
    }

    return (
        <ThemeView style={styles.container} safe={true}>
            <Spacer />

            <View style={styles.header}>
                <ThemedText title={true} style={styles.title}>
                    My shelf
                </ThemedText>

                <Link href="/create" style={styles.addButton}>
                    <Ionicons name="add" size={16} color="#fff" />
                    <ThemedText title={true} style={styles.addButtonText}>
                        Add
                    </ThemedText>
                </Link>
            </View>

            <Spacer height={10} />


            <FlatList
                data={books}
                // @ts-ignore
                keyExtractor={(item) => item?.$id}
                renderItem={({ item }) => (
                    <Pressable
                        style={styles.card}
                        // @ts-ignore
                        onPress={() => router.push(`/books/${item?.$id}`)}
                    >
                        <ThemedText style={[styles.cardTitle, { color: theme?.title }]}>
                            {item?.title}
                        </ThemedText>
                        <ThemedText style={styles.cardAuthor}>
                            Written by {item?.author}
                        </ThemedText>
                    </Pressable>
                )}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.listContent}
            />

        </ThemeView>
    );
}

export default Books;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 20,
    },
    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginTop: 10,
    },
    addButton: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
    },
    addButtonText: {
        fontSize: 14,
        color: "#fff",
        fontWeight: "bold",
    },
    listContent: {
        paddingBottom: 20,
    },
    card: {
        marginTop: 20,
        width: "100%",
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 15,
        borderColor: "#FDE68A",
        borderWidth: 1,
        borderLeftWidth: 5,
        borderLeftColor: Colors.primary,
    },
    cardTitle: {
        fontSize: 20,
        marginBottom: 6,
        fontWeight: "500",
    },
    cardAuthor: {
        fontSize: 16,
        color: Colors.primaryLight,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 32,
        marginTop: 60,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: "bold",
        marginTop: 16,
        marginBottom: 8,
        textAlign: "center",
    },
    emptySubtitle: {
        fontSize: 16,
        textAlign: "center",
        opacity: 0.7,
        marginBottom: 24,
    },
    emptyButton: {
        backgroundColor: Colors.primary,
        flexDirection: "row",
        alignItems: "center",
        gap: 8,
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 30,
        marginTop: 8,
    },
    emptyButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});