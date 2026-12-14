import { Feather, Ionicons } from "@expo/vector-icons";
import Head from "expo-router/head";
import type { ComponentProps } from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { Container } from "../components/Container";
import { ExternalLink } from "../components/ExternalLink";
import { SectionHeader } from "../components/SectionHeader";
import { usePortfolio } from "../hooks/usePortfolio";
import type { SocialPlatform } from "../types/portfolio";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

function getPlatformIcon(platform: SocialPlatform): IoniconName {
  switch (platform) {
    case "email":
      return "mail-outline";
    case "github":
      return "logo-github";
    case "linkedin":
      return "logo-linkedin";
    case "facebook":
      return "logo-facebook";
  }
}

export default function ContactScreen() {
  const { data, loading, error } = usePortfolio();

  if (loading && !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <ActivityIndicator size="large" color="#34d399" />
        <Text className="text-slate-400 text-sm mt-3">
          Loading contact links...
        </Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <Text className="text-slate-100 text-lg font-bold">
          Unable to load contact information
        </Text>
        <Text className="text-slate-400 text-sm mt-2 text-center">
          {error ?? "No contact links were returned by the active data handler."}
        </Text>
      </View>
    );
  }

  const { profile, socialLinks } = data;
  const pageTitle = `Contact — ${profile.displayName}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={`Get in touch with ${profile.displayName} in ${profile.location} via Email, GitHub, LinkedIn, or Facebook.`}
        />
        <meta property="og:title" content={pageTitle} />
      </Head>

      <ScrollView className="flex-1 bg-slate-950">
        <Container className="py-8 sm:py-12">
          <SectionHeader
            eyebrow="Get in Touch"
            title="Contact & Direct Channels"
            subtitle="Reach out directly for software development opportunities, cross-platform builds, or community and campus collaborations."
            accent="emerald"
          />

          {/* Availability & Location Banner */}
          <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-8 flex-col md:flex-row md:items-center md:justify-between gap-4">
            <View className="flex-1">
              <View className="flex-row items-center gap-2 mb-2">
                <View className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <Text className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
                  Available for Collaborations
                </Text>
              </View>
              <Text className="text-base sm:text-lg font-bold text-slate-100">
                {profile.fullName}
              </Text>
              <Text className="text-sm text-slate-400 mt-1 leading-6">
                {profile.availabilityNote}
              </Text>
            </View>

            <View className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3.5 shrink-0">
              <View className="flex-row items-center gap-2 mb-1">
                <Ionicons name="location-outline" size={16} color="#fbbf24" />
                <Text className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Based In
                </Text>
              </View>
              <Text className="text-sm font-semibold text-slate-100">
                {profile.location}
              </Text>
            </View>
          </View>

          {/* Direct Contact Cards Grid */}
          <View className="flex-col md:flex-row md:flex-wrap -mx-2.5">
            {socialLinks.map((item) => {
              const isEmail = item.platform === "email";
              return (
                <View
                  key={item.id}
                  className="w-full md:w-1/2 px-2.5 mb-5 flex"
                >
                  <ExternalLink
                    href={item.url}
                    accessibilityLabel={`Open ${item.label}: ${item.handle}`}
                    className="flex-1 bg-slate-900 border border-slate-800 hover:border-emerald-500/60 active:opacity-90 rounded-2xl p-6 justify-between"
                  >
                    <View>
                      <View className="flex-row items-center justify-between gap-3 mb-4">
                        <View
                          className={`h-11 w-11 rounded-xl items-center justify-center border ${
                            isEmail
                              ? "bg-emerald-500/15 border-emerald-500/35"
                              : "bg-slate-950 border-slate-800"
                          }`}
                        >
                          <Ionicons
                            name={getPlatformIcon(item.platform)}
                            size={22}
                            color={isEmail ? "#34d399" : "#e2e8f0"}
                          />
                        </View>
                        <Feather
                          name="arrow-up-right"
                          size={18}
                          color="#94a3b8"
                        />
                      </View>

                      <Text className="text-lg font-bold text-slate-100">
                        {item.label}
                      </Text>
                      <Text className="text-sm font-semibold text-emerald-400 mt-1">
                        {item.handle}
                      </Text>
                      <Text className="text-sm text-slate-400 mt-2.5 leading-6">
                        {item.description}
                      </Text>
                    </View>
                  </ExternalLink>
                </View>
              );
            })}
          </View>
        </Container>
      </ScrollView>
    </>
  );
}
