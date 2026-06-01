import { globalStyle } from "@/style/global";
import { View } from "react-native";
import AllCategories from "@/components/home/allCategories";
import PaginatedRecipes from "@/components/home/paginatedRecipes";
import Delivery from "@/components/home/delivery";

export default function index() {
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
      <Delivery />
      <AllCategories />
      <PaginatedRecipes />
    </View>
  );
}
