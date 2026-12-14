import "../global.css";

import { Slot } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Navbar } from "../components/Navbar";
import { usePortfolio } from "../hooks/usePortfolio";

export default function RootLayout() {
  const { data } = usePortfolio();
  const brandName = data?.profile.displayName ?? "Gabrielle Windser Gomez";

  return (
    <SafeAreaProvider>
      <View className="flex-1 bg-slate-950">
        <StatusBar style="light" />
        <Navbar variant="top" brandName={brandName} />
        <View className="flex-1">
          <Slot />
        </View>
        <Navbar variant="bottom" brandName={brandName} />
      </View>
    </SafeAreaProvider>
  );
}
