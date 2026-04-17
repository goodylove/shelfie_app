import { Client, Account, ID, Models, Avatars, Databases } from 'react-native-appwrite';

console.log("ENV CHECK:", process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT);

// export const client = new Client().setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOIN)   // Your Appwrite Endpoint
//     .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID ?? '')   // Your Project ID
//     .setPlatform('ios'); // Your Appwrite Platform (ios, android, flutter, web, etc.)




const createClient = () => {
    const endpoint = process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT;

    const projectId = process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID;

    console.log("ENDPOINT:", endpoint);

    if (!endpoint) {
        throw new Error("Appwrite endpoint is missing");
    }

    const client = new Client();

    client
        .setEndpoint(endpoint)
        .setProject(projectId!);

    return client;
};


export const client = createClient();

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client)