import "../global.css";

import { Slot } from "expo-router";
import Head from "expo-router/head";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Navbar } from "../components/Navbar";
import { usePortfolio } from "../hooks/usePortfolio";

export default function RootLayout() {
  const { data } = usePortfolio();
  const brandMark = data?.profile.brandMark ?? "G";
  const brandName = data?.profile.brandLabel ?? "Gabby";

  return (
    <SafeAreaProvider>
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@400;500;600;700&family=Mulish:wght@600;700;800&display=swap"
          rel="stylesheet"
        />
      </Head>

      <View className="flex-1 bg-light-surface">
        <StatusBar style="dark" />
        <Navbar variant="top" brandMark={brandMark} brandName={brandName} />
        <View className="flex-1">
          <Slot />
        </View>
        <Navbar variant="bottom" brandMark={brandMark} brandName={brandName} />
      </View>
    </SafeAreaProvider>
  );
}
