import Spacer from "@/components/Spacer"
import ThemedText from "@/components/ThemedText"
import ThemeView from "@/components/ThemeView"
import { Colors } from "@/constant/Colors"
import { useBooks } from "@/context/bookContext"
import { Ionicons } from "@expo/vector-icons"
import { Link } from "expo-router"
import { FlatList, Pressable, StyleSheet, useColorScheme, View } from "react-native"
import { SafeAreaView } from 'react-native-safe-area-context'

function Books() {
    const colorScheme = useColorScheme();

    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light

    const { books } = useBooks()

    return (

        <ThemeView style={styles.container} safe={true}>
            <Spacer />

            <View style={{ flexDirection: "row", justifyContent: 'space-between', alignItems: 'center', }}>
                <ThemedText title={true} style={[styles.title]}>
                    My shelf
                </ThemedText>

                <Link href="/create" style={{ backgroundColor: Colors.primary, color: '#ffff', padding: 10, borderRadius: 10, gap: 4 }}>
                    <Ionicons
                        name="add"
                        size={16}

                    />
                    <ThemedText title={true} style={[styles.title, { fontSize: 14, }]}>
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
                    <Pressable style={styles.card} >
                        <ThemedText style={[styles.cardTitle, { color: theme?.title }]}>
                            {item?.title}

                        </ThemedText>

                        <ThemedText style={styles.cardAuthor}>
                            Written by {item?.author}

                        </ThemedText>
                    </Pressable>
                )}

            />



        </ThemeView >

    )
}

export default Books

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 50,
        paddingHorizontal: 20,
        // justifyContent: "center",
        // alignItems: "center",

    },
    title: {
        fontSize: 28,
        fontWeight: "bold",
        marginTop: 10,
    },
    card: {
        marginTop: 20,
        width: '100%',
        borderRadius: 10,
        paddingHorizontal: 10,
        paddingVertical: 15,
        borderColor: '#FDE68A',
        borderWidth: 1,
        borderLeftWidth: 5,
        borderLeftColor: Colors.primary
    },
    cardTitle: {
        fontSize: 20,
        // color: Colors.primary,
        marginBottom: 6,
        fontWeight: 500
    },
    cardAuthor: {
        fontSize: 16,
        color: Colors.primaryLight
    }
})