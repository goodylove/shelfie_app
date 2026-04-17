// import Spacer from "@/components/Spacer"
// import ThemedText from "@/components/ThemedText"
// import ThemeView from "@/components/ThemeView"
// import { StyleSheet } from "react-native"
// import Create from "./create"
// import { useUser } from "@/context/userContext"
// import ThemedButton from "@/components/ThemedButton"

// function Profile() {

//     const { user, logout } = useUser();
//     return (
//         <ThemeView style={styles.container}>

//             <ThemedText title={true} style={styles.title}>
//                 {user?.name ? `Welcome, ${user.name}!` : "Welcome to Shelfie!"}
//             </ThemedText>

//             <Spacer />
//             <ThemedText title={true} style={styles.title}>
//                 Time to start reading some books
//             </ThemedText>

//             <Spacer />
//             <ThemedButton>
//                 <ThemedText onPress={logout} style={{ color: "#f2f2f2" }}>Logout</ThemedText>
//             </ThemedButton>
//         </ThemeView>
//     )
// }

// export default Profile

// const styles = StyleSheet.create({
//     container: {
//         flex: 1,
//         justifyContent: "center",
//         alignItems: "center",

//     },
//     title: {
//         fontSize: 34,
//         fontWeight: "bold",
//     }
// })


import Spacer from "@/components/Spacer";
import ThemedText from "@/components/ThemedText";
import ThemeView from "@/components/ThemeView";
import { StyleSheet, View, TouchableOpacity, Alert } from "react-native";
import { useUser } from "@/context/userContext";
import ThemedButton from "@/components/ThemedButton";
import { useBooks } from "@/context/bookContext";

function Profile() {
    const { user, logout } = useUser();
    const { books } = useBooks()

    const handleLogout = () => {
        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Logout", style: "destructive", onPress: logout }
            ]
        );
    };

    // Get initial for avatar
    const getInitial = () => {
        if (user?.name) return user.name.charAt(0).toUpperCase();
        if (user?.email) return user.email.charAt(0).toUpperCase();
        return "?";
    };

    return (
        <ThemeView style={styles.container}>
            <View style={styles.profileCard}>
                {/* Avatar */}
                <View style={styles.avatar}>
                    <ThemedText style={styles.avatarText}>{getInitial()}</ThemedText>
                </View>

                {/* User Info */}
                <ThemedText style={styles.name}>
                    {user?.name || "Reader"}
                </ThemedText>

                {user?.email && (
                    <ThemedText style={styles.email}>
                        {user.email}
                    </ThemedText>
                )}

                <Spacer height={20} />

                {/* Stats (optional simple stats) */}
                <View style={styles.statsContainer}>
                    <View style={styles.statItem}>
                        <ThemedText style={styles.statNumber}>{books?.length}</ThemedText>
                        <ThemedText style={styles.statLabel}>Books</ThemedText>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <ThemedText style={styles.statNumber}>0</ThemedText>
                        <ThemedText style={styles.statLabel}>Reading</ThemedText>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <ThemedText style={styles.statNumber}>0</ThemedText>
                        <ThemedText style={styles.statLabel}>Finished</ThemedText>
                    </View>
                </View>

                <Spacer height={20} />

                {/* Logout Button */}
                <ThemedButton onPress={handleLogout} style={styles.logoutButton}>
                    <ThemedText style={styles.logoutText}>Logout</ThemedText>
                </ThemedButton>
            </View>
        </ThemeView>
    );
}

export default Profile;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
    },
    profileCard: {
        width: "100%",
        maxWidth: 400,
        backgroundColor: "rgba(255,255,255,0.05)",
        borderRadius: 24,
        padding: 24,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#6200ee",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 48,
        fontWeight: "bold",
        color: "#ffffff",
    },
    name: {
        fontSize: 28,
        fontWeight: "bold",
        textAlign: "center",
        marginBottom: 4,
    },
    email: {
        fontSize: 16,
        opacity: 0.7,
        textAlign: "center",
        marginBottom: 16,
    },
    statsContainer: {
        flexDirection: "row",
        justifyContent: "space-around",
        width: "100%",
        marginVertical: 20,
    },
    statItem: {
        alignItems: "center",
        flex: 1,
    },
    statNumber: {
        fontSize: 24,
        fontWeight: "bold",
    },
    statLabel: {
        fontSize: 14,
        opacity: 0.6,
        marginTop: 4,
    },
    statDivider: {
        width: 1,
        backgroundColor: "rgba(255,255,255,0.2)",
        marginHorizontal: 8,
    },
    logoutButton: {
        backgroundColor: "#dc2626",
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 30,
        width: "100%",
        alignItems: "center",
    },
    logoutText: {
        color: "#ffffff",
        fontSize: 18,
        fontWeight: "600",
    },
});