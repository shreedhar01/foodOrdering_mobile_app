import { Tabs } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import Ionicons from "@expo/vector-icons/Ionicons";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { colors } from "@/style/global";

export default function search() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor:colors.brandColor,
        tabBarStyle:{borderTopColor:"#b0b6c0"},
        // animation:"none"
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Entypo name="home" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-sharp" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="order"
        options={{
          title: "Order",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome5 name="box-open" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="userProfile"
        options={{
          title: "User",
          tabBarIcon: ({ color, size }) => (
            <FontAwesome name="user-circle" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="seeAllCategories"
        options={{
          href:null
        }}
      />
      <Tabs.Screen
        name="[tag]"
        options={{
          href:null
        }}
      />
    </Tabs>
  );
}
