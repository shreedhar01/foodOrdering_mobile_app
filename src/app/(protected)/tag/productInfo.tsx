import { RecipeResponse } from "@/validations/getfoodByTags";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useQueryClient } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";

export default function productInfo() {
  let { id, tag } = useLocalSearchParams();
  const idValue = Array.isArray(id) ? id[0] : id;
  const tagValue = Array.isArray(tag) ? tag[0] : tag;
  const queryClient = useQueryClient();

  const recipe = queryClient.getQueryData<RecipeResponse[]>(["food", tag]);
  const data = recipe?.find((r) => r.id === Number(idValue));
  return (
    <View style={{ flex: 1 }}>
      <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 38 }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            textTransform: "capitalize",
          }}
        >
          {data?.name}
        </Text>
        <ScrollView
          contentContainerStyle={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Text>Heeee</Text>
        </ScrollView>
      </View>

      <View
        style={{
          flexDirection: "row",
          borderTopWidth: 1,
          borderTopColor: "#b0b6c0",
          paddingBottom: 12,
          paddingTop: 8,
          backgroundColor: "white",
          justifyContent: "space-between",
        }}
      >
        {[
          {
            icon: <Entypo name="home" size={24} color="gray" />,
            label: "Home",
            route: "/(protected)/(tabs)/",
          },
          {
            icon: <Ionicons name="search-sharp" size={24} color="gray" />,
            label: "Search",
            route: "/(protected)/(tabs)/search",
          },
          {
            icon: <FontAwesome5 name="box-open" size={24} color="gray" />,
            label: "Order",
            route: "/(protected)/(tabs)/order",
          },
          {
            icon: <FontAwesome name="user-circle" size={24} color="gray" />,
            label: "User",
            route: "/(protected)/(tabs)/userProfile",
          },
        ].map((tab) => (
          <Pressable
            key={tab.label}
            onPress={() => router.push(tab.route as any)}
            style={{ flex: 1, alignItems: "center" }}
          >
            {tab.icon}
            <Text style={{ fontSize: 12, color: "gray" }}>{tab.label}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
