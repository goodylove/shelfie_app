import { Image, useColorScheme } from "react-native"
import Logo from "@/assets/images/logo.png"


function ThemedLogo({ style, ...props }: { style?: any }) {

    const colorScheme = useColorScheme();

    return (
        <Image source={Logo} {...props} style={style} />
    )
}
export default ThemedLogo