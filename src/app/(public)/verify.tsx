import { useAuth } from "@/providers/Auth.provider";
import { useNotification } from "@/providers/Notification.provider";
import { colors, globalStyle } from "@/style/global";
import { router } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Dimensions,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TextInputKeyPressEvent,
  View,
} from "react-native";

export default function verify() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const { setIsNotify, trueOtp } = useNotification();
  const { authData, setAuthData } = useAuth();

  const otpRef = useRef<Array<TextInput | null>>([]);

  useEffect(() => {
    if (!authData || !trueOtp) return;
    if (authData !== trueOtp) return;
    router.replace("/(protected)");
  }, [authData, trueOtp]);

  const handlePress = () => {
    if (otp.join("") !== trueOtp) {
      Alert.alert(
        "Incorrect otp",
        "Check notification and provide correct notification",
      );
      return;
    }
    setAuthData(trueOtp);
  };

  const handleOtpChange = (val: string, idx: number) => {
    const newotp = [...otp];
    newotp[idx] = val;
    setOtp(newotp);

    if (val !== "" && idx < 3) {
      otpRef.current[idx + 1]?.focus();
    }
  };

  const handleKeyPress = (e: TextInputKeyPressEvent, idx: number) => {
    if (e.nativeEvent.key === "Backspace" && otp[idx] === "" && idx > 0) {
      otpRef.current[idx - 1]?.focus();
    }
  };

  return (
    <View
      style={{
        ...globalStyle.containerNormal,
        justifyContent: "flex-start",
        backgroundColor: "#f8ba90",
        padding: 0,
      }}
    >
      <View style={verifyStyle.topContainer}>
        <Text style={{ ...globalStyle.textTitle, color: "white" }}>
          Verification
        </Text>
        <Text
          style={{
            ...globalStyle.textNormal,
            color: "white",
            paddingHorizontal: 38,
            textAlign: "center",
          }}
        >
          Press Get Code for Code sent in your notification
        </Text>
      </View>
      <View style={verifyStyle.bottomContainer}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignContent: "flex-end",
          }}
        >
          <Text>CODE</Text>
          <Pressable onPress={() => setIsNotify(true)}>
            <Text
              style={{
                color: "blue",
                textDecorationLine: "underline",
                fontSize: 10,
              }}
            >
              Get Code
            </Text>
          </Pressable>
        </View>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          {otp.map((val, idx) => (
            <TextInput
              key={idx}
              ref={(ref) => {
                otpRef.current[idx] = ref;
              }}
              keyboardType="numeric"
              value={val}
              onChangeText={(val) => handleOtpChange(val, idx)}
              maxLength={1}
              style={verifyStyle.inputStyl}
              onKeyPress={(e) => handleKeyPress(e, idx)}
            />
          ))}
        </View>
        <Pressable
          onPress={handlePress}
          style={({ pressed }) => [
            {
              width: "auto",
              backgroundColor: pressed ? "#ff7f3a" : colors.brandColor,
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 12,
              height: 48,
            },
          ]}
        >
          <Text style={{ color: "white", fontSize: 16 }}>VERIFY</Text>
        </Pressable>
      </View>
    </View>
  );
}

const { width, height } = Dimensions.get("window");

const verifyStyle = StyleSheet.create({
  topContainer: {
    width: width,
    height: height * 0.3,
    alignItems: "center",
    justifyContent: "center",
  },
  bottomContainer: {
    flex: 1,
    borderTopEndRadius: 32,
    borderTopLeftRadius: 32,
    backgroundColor: "white",
    width: width,
    // alignItems:"center",
    paddingHorizontal: 28,
    paddingVertical: 16,
    gap: 16,
  },
  inputStyl: {
    width: 48,
    height: 48,
    backgroundColor: "#f7dac9",
    borderRadius: 12,
    textAlign: "center",
    textAlignVertical: "center",
  },
});
