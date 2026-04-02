import { Image, useColorScheme } from "react-native"
import Logo from "@/assets/images/logo.png"


function ThemedLogo({ ...props }: { style?: any }) {

    const colorScheme = useColorScheme();

    return (
        <Image source={Logo} {...props} />
    )
}
export default ThemedLogo