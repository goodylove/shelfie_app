import { Colors } from "@/constant/Colors";
import { useColorScheme, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function ThemeView({
    style,
    safe = false,
    ...props
}: {
    style?: any;
    safe?: boolean;
    children?: React.ReactNode;
}) {
    const colorScheme = useColorScheme();
    const insets = useSafeAreaInsets();
    //@ts-ignore
    const theme = Colors[colorScheme] ?? Colors.light;

    if (!safe) {
        return (
            <View style={[{ backgroundColor: theme.background }, style]} {...props} />
        );
    }

    return (
        <View
            style={[
                {
                    backgroundColor: theme.background,
                    // paddingTop: insets.top,
                    // paddingBottom: insets.bottom,
                },
                style,
            ]}
            {...props}
        />
    );
}
export default ThemeView;
