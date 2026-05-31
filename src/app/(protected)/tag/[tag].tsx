import { colors, globalStyle } from "@/style/global";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import { useGetFoodByTag } from "@/features/getFoodByTag";
import { RecipeResponse } from "@/validations/getfoodByTags";

export default function index() {
  const { tag } = useLocalSearchParams();
  const tagValue = Array.isArray(tag) ? tag[0] : tag;
  const {
    data: recipies = [],
    isLoading,
    error,
  } = useGetFoodByTag(tagValue ?? "");

  if (isLoading) {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 38 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              textTransform: "capitalize",
            }}
          >
            {tag}
          </Text>
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text>Loading ...</Text>
          </View>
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

  if (error) {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 38 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              textTransform: "capitalize",
            }}
          >
            {tag}
          </Text>
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text>Error while fetching data</Text>
          </View>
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

  if (recipies.length === 0) {
    return (
      <View style={{ flex: 1 }}>
        <View style={{ flex: 1, paddingHorizontal: 24, paddingTop: 38 }}>
          <Text
            style={{
              fontSize: 24,
              fontWeight: "bold",
              textTransform: "capitalize",
            }}
          >
            {tag}
          </Text>
          <View
            style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
          >
            <Text>Sorry this item is not available</Text>
          </View>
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
          {tag}
        </Text>
        <ScrollView
          contentContainerStyle={{
            flexDirection: "row",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          {(recipies ?? []).map((val: RecipeResponse) => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/(protected)/tag/productInfo",
                  params: { id: val.id, tag: tagValue },
                })
              }
              key={val.id}
              style={{
                flexDirection: "row",
                backgroundColor: "#f7dac9",
                padding: 16,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "space-between",
                gap: 8,
                width: "100%",
              }}
            >
              <Image
                source={{ uri: val.image }}
                style={{ height: 150, width: 150, borderRadius: 80 }}
              />
              <View style={{ flex: 1 }}>
                <Text style={{ fontWeight: "700", flexWrap: "wrap" }}>
                  {val.name}
                </Text>
                <View
                  style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
                >
                  <View style={{ flexDirection: "row" }}>
                    {[1, 2, 3, 4, 5].map((v) => (
                      <AntDesign
                        key={v}
                        name="star"
                        size={16}
                        color={v <= val.rating ? colors.brandColor : "gray"}
                      />
                    ))}
                  </View>
                  <Text style={{ color: "gray" }}>({val.reviewCount})</Text>
                </View>
                <Text style={{ color: "gray" }}>
                  RS{" "}
                  <Text
                    style={{ fontWeight: "900", color: "black", fontSize: 20 }}
                  >
                    {((val.id * 7) % 900) + 100}
                  </Text>
                </Text>
              </View>
            </Pressable>
          ))}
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
