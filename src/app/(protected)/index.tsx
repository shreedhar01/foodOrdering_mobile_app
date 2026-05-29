import { globalStyle } from "@/style/global";
import { Text, View } from "react-native";

export default function index() {
  return (
    <View style={{...globalStyle.containerNormal,padding:0}}>
        <Text>home</Text>
    </View>
  )
}
