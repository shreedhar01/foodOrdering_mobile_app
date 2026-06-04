import { colors, globalStyle } from "@/style/global";
import { userDetail } from "@/validations/userDetail.validation";
import { useState } from "react";
import { Alert, Image, Pressable, Text, TextInput, View } from "react-native";
import * as ImagePicker from "expo-image-picker";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { createUser } from "@/db/repositeres/user.repositery";
import { router } from "expo-router";
import { File, Paths } from "expo-file-system";

export default function index() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [focusInput, setFocusInput] = useState("");
  const [detailError, setDetailError] = useState<Map<string, string>>(
    new Map(),
  );
  const [imageLocation, setImageLocation] = useState("");

  const handleSubmit = async () => {
    try {
      const isValid = userDetail.safeParse({
        fullName,
        email,
        phoneNumber,
        profileImage: imageLocation,
      });
      if (!isValid.success) {
        const errorMap = new Map<string, string>();
        isValid.error.issues.map((v) =>
          errorMap.set(String(v.path[0]), v.message),
        );
        setDetailError(errorMap);
        // console.log(errorMap);
        return;
      }
      await createUser(isValid.data);
      router.replace("/(protected)/(tabs)");
    } catch (error) {
      Alert.alert(
        "Error",
        `Error while saving details. ${JSON.stringify(error)}`,
      );
    }
  };

  const imagePicker = async () => {
    const permissionResult =
      await ImagePicker.getMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      Alert.alert(
        "Permission required",
        "Permission to access media library is required",
      );
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      // allowsEditing: true,
    });
    // console.log(result);
    if (!result.canceled) {
      const uri = result.assets[0].uri;
      const fileName = uri.split("/").pop()!;
      const dest = new File(Paths.document, fileName);
      await new File(uri).move(dest);
      setImageLocation(dest.uri);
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
      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        {imageLocation.trim() ? (
          <Pressable onPress={imagePicker}>
            <Image
              source={{ uri: imageLocation }}
              style={{
                alignItems: "center",
                justifyContent: "center",
                borderColor: "#aaaaaa",
                borderWidth: 1,
                borderRadius: 80,
                width: 150,
                height: 150,
                padding: 8,
              }}
            />
          </Pressable>
        ) : (
          <Pressable
            onPress={imagePicker}
            style={{
              alignItems: "center",
              justifyContent: "center",
              borderColor: "#aaaaaa",
              borderWidth: 1,
              borderRadius: 80,
              width: 150,
              height: 150,
              padding: 8,
            }}
          >
            <FontAwesome6 name="image-portrait" size={40} color="#aaaaaa" />
          </Pressable>
        )}
        <Text style={{ opacity: 0.6 }}>Avatar</Text>
        {detailError.has("profileImage") && (
          <Text style={{ color: "red", fontSize: 10 }}>
            {detailError.get("profileImage")}
          </Text>
        )}
      </View>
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
