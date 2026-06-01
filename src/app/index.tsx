import { globalStyle } from "@/style/global";
import { router } from "expo-router";
import { useEffect } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import logo from "@/assets/images/logo.png";
import bgImg from "@/assets/images/background.png";

export default function Index() {
  useEffect(() => {
    setTimeout(() => {
      // router.replace("/(public)")
      router.replace("/(protected)/(tabs)");
    }, 3000);
  }, []);
  return (
    <View
      style={{ ...globalStyle.containerNormal, backgroundColor: "#f8f9f6" }}
    >
      <Image source={logo} style={logoStyle.main} />
      <Image source={bgImg} style={logoStyle.bgImage} />
    </View>
  );
}

const { width } = Dimensions.get("window");

const logoStyle = StyleSheet.create({
  main: {
    height: width * 0.4,
    width: width * 0.4,
  },
  bgImage: {
    height: width * 1.2,
    width: width * 1.2,
    position: "absolute",
    bottom: -(width * 1.2) / 2,
    right: -(width * 1.2) / 2,
    opacity: 0.6,
  },
});
