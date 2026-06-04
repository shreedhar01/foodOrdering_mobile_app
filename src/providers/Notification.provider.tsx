import * as Notification from "expo-notifications";
import React, { createContext, Dispatch, SetStateAction, useContext, useEffect, useState } from "react";
import { Alert, Platform } from "react-native";

Notification.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

type InitialData = {
  setIsNotify: Dispatch<SetStateAction<boolean>>;
  trueOtp: string;
};

const NotificationContext = createContext<InitialData | null>(null);

export function useNotification() {
  const context = useContext(NotificationContext);
  if(!context){
    throw new Error("No notification context")
  }
  return context
}

export default function NotificationProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isNotify, setIsNotify] = useState(false);
  const [trueOtp, setTrueOtp] = useState("");

  useEffect(() => {
    if (!isNotify) return;
    const notify = async () => {
      const { status: existingStatus } =
        await Notification.getPermissionsAsync();
      let finalStatus = existingStatus;
      if (existingStatus !== "granted") {
        const { status } = await Notification.requestPermissionsAsync();
        finalStatus = status;
      }
      if (finalStatus !== "granted") {
        Alert.alert("Permission error", "Notification permission not granted");
        return;
      }

      if (Platform.OS === "android") {
        Notification.setNotificationChannelAsync("OTP", {
          name: "Your OTP code",
          importance: Notification.AndroidImportance.HIGH,
          vibrationPattern: [0, 200, 100, 200],
        });
      }

      const otp = Math.floor(Math.random() * 10000) + 1000;
      setTrueOtp(String(otp));

      await Notification.scheduleNotificationAsync({
        content: {
          title: "Your OTP code is",
          body: `Verify login with ${otp} code.`,
          // data:{ screen: "Home" },
        },
        trigger: null,
      });
      setIsNotify(false);
    };
    notify();
  }, [isNotify]);

  return (
    <NotificationContext.Provider value={{ setIsNotify, trueOtp }}>
      {children}
    </NotificationContext.Provider>
  );
}
