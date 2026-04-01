import { Image, useColorScheme } from "react-native"
import LogoDark from "@/assets/images/lo.png"


function ThemedLogo({ ...props }: { style?: any }) {

    const colorScheme = useColorScheme();
    const logoColor = colorScheme === "dark" ? LogoDark : LogoDark;
    return (
        <Image source={logoColor} {...props} />
    )
}
export default ThemedLogo