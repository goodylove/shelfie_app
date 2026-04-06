import { Client, Account, ID, Models, Avatars } from 'react-native-appwrite';



export const client = new Client().setEndpoint(process.env.APPWRITE_ENDPOINT ?? '')   // Your Appwrite Endpoint
    .setProject(process.env.APPWRITE_PROJECT_ID ?? '')   // Your Project ID
    .setPlatform(process.env.APPWRITE_PLATFORM || 'ios'); // Your Appwrite Platform (ios, android, flutter, web, etc.)




export const account = new Account(client);
export const avatars = new Avatars(client);