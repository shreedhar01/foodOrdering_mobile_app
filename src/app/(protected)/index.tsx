import { colors, globalStyle } from "@/style/global";
import { Image, Pressable, Text, TextInput, View } from "react-native";


export default function index() {
  return (
    <View style={{ ...globalStyle.containerNormal, paddingHorizontal: 38 }}>
      <View style={{width:"100%"}}>
        <Text>Full Name</Text>
        <TextInput style={{backgroundColor:"gray"}}/>
      </View>
      <Pressable
        // onPress={handleSaveCart}
        style={{
          width: "100%",
          backgroundColor: colors.brandColor,
          alignItems: "center",
          justifyContent: "center",
          paddingVertical: 8,
          borderRadius: 8,
        }}
      >
        <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
          ACCESS LOCATION
        </Text>
      </Pressable>
    </View>
  );
}
