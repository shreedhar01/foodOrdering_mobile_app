import { globalStyle } from "@/style/global";
import { router } from "expo-router";
import { useEffect, useRef } from "react";
import { Dimensions, Image, StyleSheet, View } from "react-native";
import { logo_img, background_img } from "@/assets/images";
import { useAuth } from "@/providers/Auth.provider";

export default function Index() {
  const { isLoading, authData } = useAuth();
  const hasNavigated = useRef(false);
  useEffect(() => {
    if (isLoading) return;
    if (hasNavigated.current) return;
    hasNavigated.current = true;
    setTimeout(() => {
      if (authData) {
        router.replace("/(protected)");
      } else {
        router.replace("/(public)");
      }
    }, 3000);
  }, [authData, isLoading]);
  return (
    <View
      style={{ ...globalStyle.containerNormal, backgroundColor: "#f8f9f6" }}
    >
      <Image source={logo_img} style={logoStyle.main} />
      <Image source={background_img} style={logoStyle.bgImage} />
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
