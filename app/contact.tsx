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
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <ActivityIndicator size="large" color="#7800CE" />
        <Text className="text-light-on-surface-variant text-sm mt-3">
          Loading contact links...
        </Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <Text className="text-light-on-surface text-lg font-bold">
          Unable to load contact information
        </Text>
        <Text className="text-light-on-surface-variant text-sm mt-2 text-center">
          {error ?? "No contact links were returned by the active data handler."}
        </Text>
      </View>
    );
  }

  const { profile, socialLinks } = data;
  const emailLink =
    socialLinks.find((link) => link.platform === "email")?.url ??
    "mailto:gabrielle.gomez@example.com";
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

      <ScrollView className="flex-1 bg-light-surface-container-low/40">
        <Container className="py-10 sm:py-14">
          <SectionHeader
            eyebrow="GET IN TOUCH"
            title="Let’s collaborate on your next project or team"
            subtitle="Reach out directly for Computer Science internships, cross-platform builds, data analytics, or campus and hospitality collaborations."
          />

          {/* Featured Contact + Quick Details Card */}
          <View className="bg-light-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-md border border-light-surface-container flex-col lg:flex-row items-center gap-8 mb-10">
            <View className="w-full lg:flex-1">
              <Text className="text-lg font-bold text-light-on-surface">
                {profile.fullName}
              </Text>
              <Text className="text-sm sm:text-base text-light-on-surface-variant mt-2 leading-6">
                {profile.availabilityNote}
              </Text>

              <View className="flex-row flex-wrap items-center gap-4 mt-6">
                <ExternalLink
                  href={emailLink}
                  accessibilityLabel="Email Gabrielle Gomez"
                  className="flex-row items-center gap-2 px-6 py-3.5 rounded-lg bg-light-primary hover:bg-light-primary-container active:opacity-90 shadow-sm"
                >
                  <Ionicons name="mail-outline" size={18} color="#FFFFFF" />
                  <Text className="text-sm sm:text-base font-semibold text-light-on-primary">
                    Say Hello!
                  </Text>
                </ExternalLink>

                <View className="flex-row items-center gap-1.5">
                  <Ionicons name="location-outline" size={16} color="#7800CE" />
                  <Text className="text-sm text-light-on-surface-variant">
                    {profile.location}
                  </Text>
                </View>
              </View>
            </View>

            <View className="w-full lg:w-5/12 bg-light-surface-container-low rounded-2xl p-6 border border-light-surface-container">
              <Text className="text-base font-bold text-light-on-surface mb-4">
                Quick Details
              </Text>
              <View className="flex-row items-center justify-between gap-4 pb-3 border-b border-light-outline-variant/60">
                <Text className="text-sm text-light-on-surface-variant">
                  Preferred Name
                </Text>
                <Text className="text-sm font-semibold text-light-on-surface">
                  Gab / Gabby
                </Text>
              </View>
              <View className="flex-row items-center justify-between gap-4 py-3 border-b border-light-outline-variant/60">
                <Text className="text-sm text-light-on-surface-variant">
                  Degree
                </Text>
                <Text className="text-sm font-semibold text-light-on-surface">
                  BS Computer Science
                </Text>
              </View>
              <View className="flex-row items-center justify-between gap-4 pt-3">
                <Text className="text-sm text-light-on-surface-variant">
                  Unit
                </Text>
                <Text className="text-sm font-semibold text-light-on-surface">
                  1301st Infantry Bn.
                </Text>
              </View>
            </View>
          </View>

          {/* Direct Contact Channels Grid */}
          <View className="flex-col md:flex-row md:flex-wrap -mx-3">
            {socialLinks.map((item) => {
              const isEmail = item.platform === "email";
              return (
                <View
                  key={item.id}
                  className="w-full md:w-1/2 px-3 mb-6 flex"
                >
                  <ExternalLink
                    href={item.url}
                    accessibilityLabel={`Open ${item.label}: ${item.handle}`}
                    className="flex-1 bg-light-surface-container-lowest border border-light-surface-container hover:border-light-primary/50 active:opacity-95 rounded-2xl p-6 shadow-sm justify-between"
                  >
                    <View>
                      <View className="flex-row items-center justify-between gap-3 mb-4">
                        <View
                          className={`h-11 w-11 rounded-xl items-center justify-center ${
                            isEmail
                              ? "bg-light-primary"
                              : "bg-light-surface-container-low border border-light-outline-variant/60"
                          }`}
                        >
                          <Ionicons
                            name={getPlatformIcon(item.platform)}
                            size={22}
                            color={isEmail ? "#FFFFFF" : "#7800CE"}
                          />
                        </View>
                        <Feather
                          name="arrow-up-right"
                          size={18}
                          color="#7E7386"
                        />
                      </View>

                      <Text className="text-lg font-bold text-light-on-surface">
                        {item.label}
                      </Text>
                      <Text className="text-sm font-semibold text-light-primary mt-1">
                        {item.handle}
                      </Text>
                      <Text className="text-sm text-light-on-surface-variant mt-2.5 leading-6">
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
