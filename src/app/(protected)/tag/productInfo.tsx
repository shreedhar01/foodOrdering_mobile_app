import { createOrder } from "@/db/repositeres/cartRepositery";
import { colors } from "@/style/global";
import {
  PaginatedRecipeResponse,
  RecipeResponse,
} from "@/validations/getfoodByTags";
import { createOrderValidation } from "@/validations/order.validation";
import AntDesign from "@expo/vector-icons/AntDesign";
import Entypo from "@expo/vector-icons/Entypo";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import Ionicons from "@expo/vector-icons/Ionicons";
import { InfiniteData, useQueryClient } from "@tanstack/react-query";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";

export default function productInfo() {
  let { id, tag } = useLocalSearchParams();
  const idValue = Array.isArray(id) ? id[0] : id;
  const tagValue = Array.isArray(tag) ? tag[0] : tag;
  const queryClient = useQueryClient();
  const [orderNumber, setOrderNumber] = useState(1);
  let isDisabled = orderNumber === 1;

  let data: RecipeResponse | undefined;
  if (tagValue) {
    const recipe = queryClient.getQueryData<RecipeResponse[]>([
      "food",
      tagValue,
    ]);
    data = recipe?.find((r) => r.id === Number(idValue));
  } else {
    const recipe = queryClient.getQueryData<
      InfiniteData<PaginatedRecipeResponse>
    >(["infinite-recipe"]);
    data = recipe?.pages
      .flatMap((page) => page.recipes)
      .find((r) => r.id === Number(id));
  }

  if (!data) {
    return (
      <View>
        <Text>notexist</Text>
      </View>
    );
  }

  const handleAddToCart = async () => {
    try {
      const isValid = createOrderValidation.safeParse({
        name: data?.name,
        price: ((data.id * 7) % 900) + 100,
        quantity: orderNumber,
        img: data?.image,
      });
      if (!isValid.success) {
        Alert.alert("Unable to add to cart", "Some field are missing");
        return;
      }
      await createOrder(isValid.data);
      Alert.alert(
        "Added to cart",
        `${orderNumber} ${data.name} is successfully added to cart. `,
        [
          {
            text: "Ok",
            style: "default",
          },
        ],
        {
          cancelable: true,
        },
      );
    } catch (error) {
      Alert.alert("Unable to add to cart", JSON.stringify(error));
    }
  };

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
            gap: 12,
          }}
        >
          <View
            style={{
              backgroundColor: "#f7dac9",
              justifyContent: "center",
              alignItems: "center",
              width: "100%",
              paddingVertical: 16,
              borderRadius: 16,
              marginVertical: 12,
            }}
          >
            <Image
              source={{ uri: data?.image }}
              style={{
                height: 200,
                width: 200,
                borderRadius: 400,
              }}
            />
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <View
              style={{ flexDirection: "row", alignItems: "baseline", gap: 4 }}
            >
              <View style={{ flexDirection: "row" }}>
                {[1, 2, 3, 4, 5].map((v) => (
                  <AntDesign
                    key={v}
                    name="star"
                    size={16}
                    color={v <= data.rating ? colors.brandColor : "gray"}
                  />
                ))}
              </View>
              <Text>({data.reviewCount})</Text>
            </View>

            <Text style={{ color: "gary" }}>
              RS
              <Text style={{ fontWeight: "900", color: "black", fontSize: 20 }}>
                {((data.id * 7) % 900) + 100}
              </Text>
            </Text>
          </View>

          <View style={{ width: "100%", gap: 4 }}>
            <Text style={{ fontSize: 16, fontWeight: "700" }}>Ingredients</Text>
            <View
              style={{
                width: "100%",
                flexDirection: "row",
                flexWrap: "wrap",
                gap: 2,
              }}
            >
              {data?.ingredients.map((v) => (
                <View
                  key={v}
                  style={{
                    backgroundColor: "#f7dac9",
                    paddingHorizontal: 12,
                    paddingVertical: 2,
                    borderRadius: 16,
                  }}
                >
                  <Text style={{}}>{v}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </View>

      <View
        style={{
          paddingHorizontal: 24,
          paddingVertical: 24,
          backgroundColor: "#f7dac9",
          borderTopStartRadius: 24,
          borderTopEndRadius: 24,
          gap: 32,
        }}
      >
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <Text style={{ color: "gary" }}>
            RS
            <Text style={{ fontWeight: "900", color: "black", fontSize: 20 }}>
              {(((data.id * 7) % 900) + 100) * orderNumber}
            </Text>
          </Text>
          <View
            style={{ flexDirection: "row", gap: 8, alignContent: "center" }}
          >
            <Pressable
              onPress={() => setOrderNumber((v) => v - 1)}
              disabled={isDisabled}
              style={{}}
            >
              <Entypo
                name="circle-with-minus"
                size={24}
                color={isDisabled ? "gray" : "black"}
              />
            </Pressable>
            <Text style={{}}>{orderNumber}</Text>
            <Pressable onPress={() => setOrderNumber((v) => v + 1)} style={{}}>
              <Entypo name="circle-with-plus" size={24} color="black" />
            </Pressable>
          </View>
        </View>

        <Pressable
          onPress={handleAddToCart}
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
            ADD TO CART
          </Text>
        </Pressable>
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
