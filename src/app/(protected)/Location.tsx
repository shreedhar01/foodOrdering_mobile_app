import { colors, globalStyle } from "@/style/global";
import { Image, Pressable, Text, View } from "react-native";
import { location_img } from "@/assets/images"
import { router } from "expo-router";
import { useLocation } from "@/providers/Location.provider";

export default function Location() {
  const {location,setAccessLocation} = useLocation()

  if(location){
    router.push("/(protected)/UserDetail")
  }
  return (
    <View style={{ ...globalStyle.containerNormal, paddingHorizontal: 38 }}>
      <Image
        source={location_img}
        style={{ width: 300, height: 300, borderRadius: 100 }}
      />
      <Pressable
        onPress={() => setAccessLocation(true)}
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

      <Text
        style={{
          ...globalStyle.textTitle,
          fontSize: 12,
          textAlign: "center",
          opacity: 0.4,
        }}
      >
        Give access to location to Quick Bite. Location will be used when app is
        used
      </Text>
    </View>
  );
}
