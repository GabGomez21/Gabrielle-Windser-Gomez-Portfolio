import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import Head from "expo-router/head";
import { Pressable, Text, View } from "react-native";
import { Container } from "../components/Container";

export default function NotFoundScreen() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found | Gabrielle Windser Gomez</title>
      </Head>

      <View className="flex-1 bg-slate-950 items-center justify-center py-16">
        <Container className="items-center">
          <View className="px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 mb-4">
            <Text className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Error 404
            </Text>
          </View>

          <Text className="text-3xl sm:text-4xl font-extrabold text-slate-100 text-center">
            Page Not Found
          </Text>

          <Text className="text-sm sm:text-base text-slate-400 mt-3 text-center max-w-md leading-6">
            The route you navigated to does not exist. Return to the home page
            to explore projects, credentials, and contact channels.
          </Text>

          <Link href="/" asChild>
            <Pressable
              accessibilityRole="link"
              className="mt-7 flex-row items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:opacity-90"
            >
              <Feather name="home" size={16} color="#020617" />
              <Text className="text-sm font-bold text-slate-950">
                Back to Home
              </Text>
            </Pressable>
          </Link>
        </Container>
      </View>
    </>
  );
}
