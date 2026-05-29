import { globalStyle } from "@/style/global";
import { Text, View } from "react-native";

export default function index() {
  return (
    <View style={{...globalStyle.containerNormal,padding:0, backgroundColor:"#f8ba90"}}>
        <Text>home</Text>
    </View>
  )
}
