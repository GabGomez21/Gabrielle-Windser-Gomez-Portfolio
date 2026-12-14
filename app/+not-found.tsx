import { Feather } from "@expo/vector-icons";
import { Link } from "expo-router";
import Head from "expo-router/head";
import { Pressable, Text, View } from "react-native";
import { Container } from "../components/Container";

export default function NotFoundScreen() {
  return (
    <>
      <Head>
        <title>404 — Page Not Found | Gabrielle Gomez</title>
      </Head>

      <View className="flex-1 bg-light-surface items-center justify-center py-16">
        <Container className="items-center">
          <View className="px-4 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant mb-4">
            <Text className="text-xs font-bold uppercase tracking-widest text-light-primary">
              Error 404
            </Text>
          </View>

          <Text className="text-3xl sm:text-4xl font-extrabold text-light-on-surface text-center">
            Page Not Found
          </Text>

          <Text className="text-sm sm:text-base text-light-on-surface-variant mt-3 text-center max-w-md leading-6">
            The route you navigated to does not exist. Return to the home page
            to explore projects, credentials, and contact channels.
          </Text>

          <Link href="/" asChild>
            <Pressable
              accessibilityRole="link"
              className="mt-7 flex-row items-center gap-2 px-6 py-3.5 rounded-lg bg-light-primary hover:bg-light-primary-container active:opacity-90 shadow-sm"
            >
              <Feather name="home" size={16} color="#FFFFFF" />
              <Text className="text-sm font-semibold text-light-on-primary">
                Back to Home
              </Text>
            </Pressable>
          </Link>
        </Container>
      </View>
    </>
  );
}
