import { Image, Pressable, ScrollView, Text, View } from "react-native";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import {
  pizza,
  vegetarian,
  biryani,
  bibimbap,
  butter_chicken,
} from "@/assets/images/allCategories";
import { router } from "expo-router";

export default function AllCategories() {
  const categorieImg = [
    {
      name: "Pizza",
      img: pizza,
    },
    {
      name: "Biryani",
      img: biryani,
    },
    {
      name: "Butter Chicken",
      img: butter_chicken,
    },
    {
      name: "Vegetarian",
      img: vegetarian,
    },
    {
      name: "Bibimbap",
      img: bibimbap,
    },
  ];

  return (
    <View style={{ gap: 8 }}>
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          width: "100%",
        }}
      >
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>All Categories</Text>
        <Pressable
          onPress={() => router.push("/(protected)/(tabs)/seeAllCategories")}
          style={{ flexDirection: "row", alignItems: "center" }}
        >
          <Text>See All</Text>
          <MaterialIcons
            name="keyboard-arrow-right"
            size={20}
            color="black"
            style={{ opacity: 0.4 }}
          />
        </Pressable>
      </View>
      <ScrollView
        horizontal={true}
        contentContainerStyle={{
          flexDirection: "row",
          gap: 8,
        }}
        style={{
          flexGrow: 0,
        }}
      >
        {categorieImg.map((val, idx) => (
          <Pressable
            key={idx}
            onPress={() =>
              router.push(
                `/(protected)/(tabs)/${val.name.toLowerCase().trim().split(" ").join("_")}`,
              )
            }
            style={{
              backgroundColor: "#f7dac9",
              padding: 8,
              borderRadius: 16,
              flexDirection: "row",
              gap: 4,
              alignItems: "center",
            }}
          >
            <Image
              source={val.img}
              style={{ height: 32, width: 32, borderRadius: 16 }}
            />
            <Text>{val.name}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}
