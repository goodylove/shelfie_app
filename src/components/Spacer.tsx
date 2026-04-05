
import { View } from "react-native";

function Spacer({ height = 20, width }: { height?: number, width?: number }) {
    return <View style={{ height, width }} />;
}
export default Spacer