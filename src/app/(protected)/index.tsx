import { router } from "expo-router";
import { useLocation } from "@/providers/Location.provider";
import { useUser } from "@/providers/User.provider";
import { useEffect } from "react";

export default function index() {
  const { isLoading: locationIsLoading, location } = useLocation();
  const { isLoading: userIsLoading, user } = useUser();
  useEffect(() => {
    if (userIsLoading || locationIsLoading) return;
    if (location && user) {
      router.replace("/(protected)/(tabs)");
    } else if (location) {
      router.replace("/(protected)/UserDetail");
    } else {
      router.replace("/(protected)/Location");
    }
  }, [userIsLoading, user, location, locationIsLoading]);

  return <></>;
}
