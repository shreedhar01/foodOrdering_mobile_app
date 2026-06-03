import { colors, globalStyle } from "@/style/global";
import { userDetail } from "@/validations/userDetail.validation";
import { useState } from "react";
import { Image, Pressable, Text, TextInput, View } from "react-native";

export default function index() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [focusInput, setFocusInput] = useState("");
  const [detailError, setDetailError] = useState<Map<string, string>>(
    new Map(),
  );

  const handleSubmit = async () => {
    const isValid = userDetail.safeParse({
      fullName,
      email,
      phoneNumber,
    });
    if (!isValid.success) {
      const errorMap = new Map<string, string>();
      isValid.error.issues.map((v) =>
        errorMap.set(String(v.path[0]), v.message),
      );
      setDetailError(errorMap);
      console.log(errorMap);
    }
  };

  return (
    <View
      style={{
        ...globalStyle.containerNormal,
        paddingHorizontal: 24,
        justifyContent: "flex-start",
        paddingTop: 32,
      }}
    >
      <Text
        style={{
          fontSize: 16,
          fontWeight: "bold",
          textAlign: "left",
          width: "100%",
        }}
      >
        User Detail
      </Text>
      <View></View>
      <View style={{ width: "100%", gap: 12 }}>
        <View style={{ width: "100%" }}>
          <Text style={{ opacity: 0.6 }}>Full Name</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            style={{
              backgroundColor: "#ffeee2",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: `${focusInput === "full-name" ? "black" : "#aaaaaa"}`,
            }}
            onFocus={() => setFocusInput("full-name")}
            onBlur={() => setFocusInput("")}
          />
          {detailError.has("fullName") && (
            <Text style={{ color: "red", fontSize: 10 }}>
              {detailError.get("fullName")}
            </Text>
          )}
        </View>

        <View style={{ width: "100%" }}>
          <Text style={{ opacity: 0.6 }}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={{
              backgroundColor: "#ffeee2",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: `${focusInput === "email" ? "black" : "#aaaaaa"}`,
            }}
            onFocus={() => setFocusInput("email")}
            onBlur={() => setFocusInput("")}
          />
          {detailError.has("email") && (
            <Text style={{ color: "red", fontSize: 10 }}>
              {detailError.get("email")}
            </Text>
          )}
        </View>

        <View style={{ width: "100%" }}>
          <Text style={{ opacity: 0.6 }}>Phone Number</Text>
          <TextInput
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            keyboardType="numeric"
            style={{
              backgroundColor: "#ffeee2",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: `${focusInput === "phone-number" ? "black" : "#aaaaaa"}`,
            }}
            onFocus={() => setFocusInput("phone-number")}
            onBlur={() => setFocusInput("")}
          />
          {detailError.has("phoneNumber") && (
            <Text style={{ color: "red", fontSize: 10 }}>
              {detailError.get("phoneNumber")}
            </Text>
          )}
        </View>
      </View>
      <Pressable
        onPress={handleSubmit}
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
          SAVE DETAILS
        </Text>
      </Pressable>
    </View>
  );
}
