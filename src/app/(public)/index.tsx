import { colors, globalStyle } from "@/style/global";
import {
  Dimensions,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import foodCrown from "@/assets/images/foodCrown.png";
import { router } from "expo-router";

export default function favourite() {
  return (
    <View style={{ ...globalStyle.containerNormal }}>
      <Image source={foodCrown} style={favStyle.favImg} />
      <Text style={globalStyle.textTitle}>All your favourites</Text>
      <Text
        style={{ ...globalStyle.textNormal, textAlign: "center", opacity: 0.6 }}
      >
        Get all your loved food in one place, you just place the order we do
        rest
      </Text>
      <View style={{ alignItems: "center", gap: 16 }}>
        <Pressable
          onPress={() => router.push("/(public)/chef")}
          style={({ pressed }) => [
            favStyle.btn,
            {
              backgroundColor: pressed ? "#ff7f3a" : colors.brandColor,
            },
          ]}
        >
          <Text style={{ color: "white" }}>Next</Text>
        </Pressable>
        <Text
          onPress={() => router.push("/(public)/verify")}
          style={{ opacity: 0.4 }}
        >
          Skip
        </Text>
      </View>
    </View>
  );
}

const { width } = Dimensions.get("window");

const favStyle = StyleSheet.create({
  favImg: {
    width: width * 0.8,
    height: width * 0.8,
  },
  btn: {
    width: width * 0.8,
    alignItems: "center",
    paddingVertical: width * 0.04,
    borderRadius: 8,
  },
});
