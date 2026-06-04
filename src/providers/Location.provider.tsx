import { router } from "expo-router";
import React, {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
} from "react";
import { Alert } from "react-native";
import * as ExpoLocation from "expo-location";

type InitialData = {
  location: ExpoLocation.LocationObject | null;
  setAccessLocation: Dispatch<SetStateAction<boolean>>;
  isLoading:boolean
};

const LocationContext = createContext<InitialData | null>(null);

export function useLocation() {
  const context = useContext(LocationContext);

  if (!context) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}

export default function LocationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [location, setLocation] = useState<ExpoLocation.LocationObject | null>(
    null,
  );
  const [accessLocation, setAccessLocation] = useState(true);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!accessLocation) return;
    const getCurrentLocation = async () => {
      const { status } = await ExpoLocation.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert(
          "Permission denied",
          "Permission to access location was denied",
        );
      }
      const location = await ExpoLocation.getCurrentPositionAsync({});
      setLocation(location);
      setAccessLocation(false)
      setIsLoading(false)
    };
    getCurrentLocation();
  }, [accessLocation]);

  return (
    <LocationContext.Provider value={{ location, setAccessLocation, isLoading }}>
      {children}
    </LocationContext.Provider>
  );
}
