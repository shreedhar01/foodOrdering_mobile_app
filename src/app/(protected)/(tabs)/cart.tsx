import { editOrder, getOrder } from "@/db/repositeres/cartRepositery";
import { colors, globalStyle } from "@/style/global";
import { CartItem } from "@/validations/order.validation";
import Entypo from "@expo/vector-icons/Entypo";
import { useEffect, useState } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";

export default function Cart() {
  const [initialData, setInitialData] = useState<CartItem[]>([]);
  const [data, setData] = useState<CartItem[]>([]);
  const [shouldFetch, setShouldFetch] = useState(true)

  const isDataUnchanged = JSON.stringify(data) === JSON.stringify(initialData);
  const totalCost = data.reduce((accumulator, currentValue) => {
    return currentValue.price * currentValue.quantity + accumulator;
  }, 0);

  useEffect(() => {
    if(!shouldFetch) return
    const fetchData = async () => {
      const fetchData = await getOrder();
      setData(fetchData);
      setInitialData(fetchData);
      setShouldFetch(false)
    };
    fetchData();
  }, [shouldFetch]);

  const handleSaveCart = async () => {
    if (isDataUnchanged) return;
    try {
      const updatedData = data.filter((v, i) => v !== initialData[i]);
      await editOrder(updatedData);
      setShouldFetch(true)
      Alert.alert(
        "Success",
        "Cart changes save successfully",
        [{ text: "Ok", style: "default" }],
        { cancelable: true },
      );
    } catch (error) {
      Alert.alert(
        "Error",
        "Unable to save your cart changes",
        [{ text: "Ok", style: "default" }],
        { cancelable: true },
      );
    }
  };

  return (
    <View
      style={{
        ...globalStyle.containerNormal,
        paddingTop: 38,
        alignItems: "flex-start",
        justifyContent: "space-between",
        gap: 4,
      }}
    >
      <View style={{ paddingHorizontal: 24, width: "100%", flex: 1 }}>
        <Text style={{ fontSize: 16, fontWeight: "bold" }}>Cart</Text>
        <ScrollView
          style={{ flex: 1, width: "100%" }}
          contentContainerStyle={{ gap: 2 }}
        >
          {data.length === 0 ? (
            <Text>Add some food to cart</Text>
          ) : (
            data.map((v) => (
              <View
                key={v.id}
                style={{
                  flexDirection: "row",
                  backgroundColor: "#f7dac9",
                  borderRadius: 16,
                  padding: 16,
                  gap: 8,
                }}
              >
                <Image
                  source={{ uri: v.img }}
                  style={{ width: 100, height: 100, borderRadius: 100 }}
                />
                <View style={{ justifyContent: "space-between" }}>
                  <Text style={{ fontWeight: "700", flexWrap: "wrap" }}>
                    {v.name}
                  </Text>
                  <Text style={{ color: "gray" }}>
                    RS{" "}
                    <Text
                      style={{
                        fontWeight: "900",
                        color: "black",
                        fontSize: 20,
                      }}
                    >
                      {v.price * v.quantity}
                    </Text>
                  </Text>

                  <View
                    style={{
                      flexDirection: "row",
                      gap: 8,
                      alignContent: "center",
                    }}
                  >
                    <Pressable
                      onPress={() => {
                        setData((c) =>
                          c.map((i) =>
                            i.id === v.id
                              ? { ...i, quantity: i.quantity - 1 }
                              : i,
                          ),
                        );
                      }}
                      disabled={v.quantity === 1 ? true : false}
                      style={{}}
                    >
                      <Entypo
                        name="circle-with-minus"
                        size={24}
                        color={v.quantity === 1 ? "gray" : "black"}
                      />
                    </Pressable>
                    <Text style={{}}>{v.quantity}</Text>
                    <Pressable
                      onPress={() => {
                        setData((c) =>
                          c.map((i) =>
                            i.id === v.id
                              ? { ...i, quantity: i.quantity + 1 }
                              : i,
                          ),
                        );
                      }}
                      style={{}}
                    >
                      <Entypo name="circle-with-plus" size={24} color="black" />
                    </Pressable>
                  </View>
                </View>
              </View>
            ))
          )}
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
          width: "100%",
        }}
      >
        <View
          style={{
            width: "100%",
          }}
        >
          <Text style={{ color: "gary", textAlign: "center", marginBottom: 0 }}>
            RS
            <Text style={{ fontWeight: "900", color: "black", fontSize: 20 }}>
              {totalCost}
            </Text>
          </Text>
          <Text
            style={{
              textAlign: "center",
              color: "gray",
              fontSize: 12,
              marginTop: -8,
            }}
          >
            Total
          </Text>
        </View>

        <Pressable
          onPress={handleSaveCart}
          style={{
            width: "100%",
            backgroundColor: `${isDataUnchanged ? "gray" : colors.brandColor}`,
            alignItems: "center",
            justifyContent: "center",
            paddingVertical: 8,
            borderRadius: 8,
          }}
          disabled={isDataUnchanged ? true : false}
        >
          <Text style={{ color: "white", fontSize: 16, fontWeight: "bold" }}>
            SAVE CART
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
