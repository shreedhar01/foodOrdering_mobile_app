import { useEffect, useState } from "react";
import { router } from "expo-router";
import { useLocation } from "@/providers/Location.provider";
import { useUser } from "@/providers/User.provider";

export default function index() {
  const { location } = useLocation();
  const { user } = useUser();
  if (location && user) {
    router.replace("/(protected)/(tabs)");
  } else if (location) {
    router.replace("/(protected)/UserDetail");
  } else {
    router.replace("/(protected)/Location");
  }

  return <></>;
}
