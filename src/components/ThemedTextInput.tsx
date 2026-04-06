import { Colors } from '@/constant/Colors'
import React from 'react'
import { TextInput, TextInputProps, useColorScheme } from "react-native"
type Props = TextInputProps & {
    style?: any;
};
const ThemedTextInput = ({ style, placeholder, ...props }: Props) => {
    const colorScheme = useColorScheme()
    // @ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light
    return (
        <TextInput placeholder={placeholder} style={[{
            backgroundColor: theme.uiBackground,
            color: theme.text,
            padding: 10,
            borderRadius: 5,
        }, style]}

            {...props}
        />


    )
}

export default ThemedTextInput
