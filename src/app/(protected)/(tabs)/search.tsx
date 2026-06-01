import { useSearchPaginatedFood } from "@/features/searchPaginatedFood";
import { colors, globalStyle } from "@/style/global";
import { RecipeResponse } from "@/validations/getfoodByTags";
import AntDesign from "@expo/vector-icons/AntDesign";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

export default function search() {
  const [value, setValue] = useState("");
  const [stableValue, setStableValue] = useState("");
  const { data, isLoading, isFetchingNextPage, hasNextPage, fetchNextPage } =
    useSearchPaginatedFood(stableValue);

  const recipes = (data?.pages ?? []).flatMap((page) => page.recipes);

  useEffect(() => {
    if (!value.trim()) return;
    const timer = setTimeout(() => {
      setStableValue(value);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [value]);

  const handleScroll = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;
    const isNearBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - 100;
    if (isNearBottom && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };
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
      <View style={{ width: "100%", gap: 4 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Search</Text>
        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="Search for food"
          style={{
            borderColor: "gray",
            borderWidth: 1,
            borderRadius: 8,
            width: "100%",
          }}
        />
      </View>
      <View style={{ width: "100%" }}>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Result</Text>
        <ScrollView
          onScroll={handleScroll}
          scrollEventThrottle={400}
          contentContainerStyle={{ gap: 2, paddingBottom: 160 }}
        >
          {recipes.length === 0 ? (
            <View
              style={{
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 32, opacity: 0.4 }}>
                Search for other food
              </Text>
            </View>
          ) : (
            recipes.map((val: RecipeResponse) => (
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/(protected)/tag/productInfo",
                    params: { id: val.id },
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
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 8,
                    }}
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
                      style={{
                        fontWeight: "900",
                        color: "black",
                        fontSize: 20,
                      }}
                    >
                      {((val.id * 7) % 900) + 100}
                    </Text>
                  </Text>
                </View>
              </Pressable>
            ))
          )}
          {isFetchingNextPage && <ActivityIndicator />}
        </ScrollView>
      </View>
    </View>
  );
}
