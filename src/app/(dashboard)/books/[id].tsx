import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { useBooks } from "@/context/bookContext";
import { useLocalSearchParams, router, useRouter } from "expo-router";
import React from "react";
import {
    StyleSheet,
    ActivityIndicator,
    ScrollView,
    TouchableOpacity,
    Alert,
} from "react-native";

interface Book {
    id: string;
    title: string;
    author: string;
    description: string;
}

function BookDetails() {
    const [book, setBook] = React.useState<Book | null>(null);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [deleting, setDeleting] = React.useState(false);
    const { getBookById, deleteBook } = useBooks();
    const { id } = useLocalSearchParams();
    const router = useRouter()

    async function fetchBook() {
        try {
            setLoading(true);
            setError(null);
            // @ts-ignore
            const res = await getBookById(id);
            setBook(res);
        } catch (err) {
            setError("Failed to load book details. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete() {
        try {
            setDeleting(true)
            //@ts-ignore
            await deleteBook(id)
            setBook(null)

            router.replace('/books')
        } catch (error) {
            setError('An error occurred')
        } finally {
            setDeleting(false)
        }
    }

    React.useEffect(() => {
        if (id) {
            fetchBook();
        }
    }, [id]);

    if (loading) {
        return (
            <ThemeView style={styles.centerContainer}>
                <ActivityIndicator size="large" color="#6200ee" />
                <ThemedText style={styles.loadingText}>Loading book details...</ThemedText>
            </ThemeView>
        );
    }

    if (error) {
        return (
            <ThemeView style={styles.centerContainer}>
                <ThemedText style={styles.errorText}>{error}</ThemedText>
            </ThemeView>
        );
    }

    if (!book) {
        return (
            <ThemeView style={styles.centerContainer}>
                <ThemedText style={styles.errorText}>Book not found</ThemedText>
            </ThemeView>
        );
    }

    return (
        <ThemeView style={styles.container} safe={true}>
            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Title Section */}
                <ThemedText style={styles.title}>{book.title}</ThemedText>

                {/* Author Section */}
                <ThemedText style={styles.author}>by {book.author}</ThemedText>

                {/* Description Section */}
                <ThemedText style={styles.descriptionLabel}>Description</ThemedText>
                <ThemedText style={styles.description}>
                    {book.description || "No description available for this book."}
                </ThemedText>

                {/* Delete Button */}
                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={handleDelete}
                    disabled={deleting}
                    activeOpacity={0.7}
                >
                    {deleting ? (
                        <ActivityIndicator size="small" color="#ffffff" />
                    ) : (
                        <ThemedText style={styles.deleteButtonText}>Delete Book</ThemedText>
                    )}
                </TouchableOpacity>
            </ScrollView>
        </ThemeView>
    );
}

export default BookDetails;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        padding: 24,
        paddingBottom: 40,
    },
    centerContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 12,
        lineHeight: 40,
        letterSpacing: 0.5,
    },
    author: {
        fontSize: 18,
        fontStyle: "italic",
        marginBottom: 24,
        opacity: 0.8,
        letterSpacing: 0.3,
    },
    descriptionLabel: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 12,
        marginTop: 8,
    },
    description: {
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0.3,
        opacity: 0.9,
    },
    deleteButton: {
        backgroundColor: "#8a0808d8",
        paddingVertical: 14,
        paddingHorizontal: 20,
        borderRadius: 12,
        alignItems: "center",
        marginTop: 32,
        marginBottom: 16,
    },
    deleteButtonText: {
        color: "#ffffff",
        fontSize: 16,
        fontWeight: "600",
    },
    loadingText: {
        marginTop: 12,
        fontSize: 16,
    },
    errorText: {
        fontSize: 16,
        textAlign: "center",
        color: "#dc2626",
    },
});