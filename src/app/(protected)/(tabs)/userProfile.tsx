import { useUser } from "@/providers/User.provider";
import { globalStyle } from "@/style/global";
import { User } from "@/validations/userDetail.validation";
import { useEffect, useState } from "react";
import { Image, Text, View } from "react-native";

export default function userProfile() {
  const [user,setUser] = useState<User | null>(null)
  const { isLoading, user: userData } = useUser();
  
  useEffect(()=>{
    if(isLoading)return
    setUser(userData)
  },[isLoading, userData])
  return (
    <View
      style={{
        ...globalStyle.containerNormal,
        paddingHorizontal: 24,
        paddingTop: 38,
        alignItems: "flex-start",
        justifyContent: "flex-start",
        gap: 16,
      }}
    >
      <Text style={{ fontSize: 16, fontWeight: "bold" }}>User Profile</Text>

      <View
        style={{
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <Image
          source={{ uri: user?.profileImage }}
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
        <Text style={{ opacity: 0.6 }}>Avatar</Text>
      </View>

      <View style={{ width: "100%", gap: 12 }}>
        <View style={{ width: "100%" }}>
          <Text style={{ opacity: 0.6 }}>Full Name</Text>
          <Text
            style={{
              backgroundColor: "#ffeee2",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#aaaaaa",
              padding: 8,
            }}
          >
            {user?.fullName}
          </Text>
        </View>

        <View style={{ width: "100%" }}>
          <Text style={{ opacity: 0.6 }}>Email</Text>
          <Text
            style={{
              backgroundColor: "#ffeee2",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#aaaaaa",
              padding: 8,
            }}
          >
            {user?.email}
          </Text>
        </View>

        <View style={{ width: "100%" }}>
          <Text style={{ opacity: 0.6 }}>Phone Number</Text>
          <Text
            style={{
              backgroundColor: "#ffeee2",
              borderRadius: 8,
              borderWidth: 1,
              borderColor: "#aaaaaa",
              padding: 8,
            }}
          >
            {user?.phoneNumber}
          </Text>
        </View>
      </View>
    </View>
  );
}
