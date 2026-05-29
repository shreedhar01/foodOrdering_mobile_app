import { globalStyle } from "@/style/global";
import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";

export default function index() {
  const { tag } = useLocalSearchParams();
  return (
    <View style={globalStyle.containerNormal}>
      <Text>hey</Text>
      <Text>{tag}</Text>
    </View>
  );
}
