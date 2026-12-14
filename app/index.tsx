import { Feather, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link } from "expo-router";
import Head from "expo-router/head";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { Container } from "../components/Container";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeader } from "../components/SectionHeader";
import { usePortfolio } from "../hooks/usePortfolio";

export default function HomeScreen() {
  const { data, loading, error } = usePortfolio();

  if (loading && !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <ActivityIndicator size="large" color="#34d399" />
        <Text className="text-slate-400 text-sm mt-3">Loading portfolio...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <Text className="text-slate-100 text-lg font-bold">
          Unable to load portfolio
        </Text>
        <Text className="text-slate-400 text-sm mt-2 text-center">
          {error ?? "No portfolio records were returned by the active handler."}
        </Text>
      </View>
    );
  }

  const { profile, highlights, skills, projects } = data;
  const featuredProjects = projects.filter((project) => project.featured);
  const pageTitle = `${profile.displayName} — Software Developer & Philippine Army Reservist`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={profile.shortIntro} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={profile.shortIntro} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={profile.siteUrl} />
      </Head>

      <ScrollView
        className="flex-1 bg-slate-950"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Hero Section */}
        <View className="border-b border-slate-900 bg-slate-950 pt-8 pb-12 sm:pt-14 sm:pb-16">
          <Container>
            <View className="flex-col md:flex-row items-center md:items-center gap-8 md:gap-12">
              {/* Profile Photo Placeholder */}
              <View className="items-center justify-center shrink-0">
                <View className="p-1.5 rounded-3xl bg-slate-900 border border-slate-800 shadow-lg">
                  <View className="w-40 h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 rounded-2xl overflow-hidden bg-slate-950">
                    <Image
                      source={{ uri: profile.avatarUri }}
                      contentFit="cover"
                      transition={200}
                      accessibilityLabel={`Portrait placeholder for ${profile.displayName}`}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </View>
                </View>

                <View className="flex-row items-center gap-2 mt-3 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30">
                  <Ionicons name="shield-checkmark" size={13} color="#fbbf24" />
                  <Text className="text-xs font-semibold text-amber-400">
                    1301st IB (CAMANAVA) • Class Kampilan
                  </Text>
                </View>
              </View>

              {/* Hero Copy & CTAs */}
              <View className="flex-1 items-center md:items-start">
                <View className="flex-row flex-wrap items-center justify-center md:justify-start gap-2 mb-4">
                  <View className="flex-row items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35">
                    <View className="h-2 w-2 rounded-full bg-emerald-400" />
                    <Text className="text-xs font-semibold text-emerald-400">
                      Hi, I&apos;m {profile.greetingName}
                    </Text>
                  </View>

                  <View className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
                    <Text className="text-xs font-medium text-slate-300">
                      Also known as: {profile.nicknames.join(" • ")}
                    </Text>
                  </View>
                </View>

                <Text className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-100 tracking-tight text-center md:text-left leading-tight">
                  {profile.displayName}
                </Text>

                <Text className="text-base sm:text-lg font-semibold text-emerald-400 mt-2.5 text-center md:text-left leading-7">
                  {profile.headline}
                </Text>

                <Text className="text-sm sm:text-base text-slate-400 mt-4 leading-7 text-center md:text-left max-w-2xl">
                  {profile.shortIntro}
                </Text>

                <View className="flex-row items-center gap-2 mt-4">
                  <Ionicons name="location-outline" size={16} color="#94a3b8" />
                  <Text className="text-xs sm:text-sm text-slate-400">
                    {profile.location}
                  </Text>
                </View>

                {/* Primary CTA Buttons */}
                <View className="flex-row flex-wrap items-center justify-center md:justify-start gap-3 mt-7">
                  <Link href="/projects" asChild>
                    <Pressable
                      accessibilityRole="link"
                      className="flex-row items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:opacity-90"
                    >
                      <Text className="text-sm font-bold text-slate-950">
                        View Projects
                      </Text>
                      <Feather name="arrow-right" size={16} color="#020617" />
                    </Pressable>
                  </Link>

                  <Link href="/about" asChild>
                    <Pressable
                      accessibilityRole="link"
                      className="flex-row items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-amber-400/60 active:opacity-90"
                    >
                      <Ionicons
                        name="ribbon-outline"
                        size={16}
                        color="#fbbf24"
                      />
                      <Text className="text-sm font-semibold text-slate-100">
                        My Credentials
                      </Text>
                    </Pressable>
                  </Link>

                  <Link href="/contact" asChild>
                    <Pressable
                      accessibilityRole="link"
                      className="flex-row items-center gap-2 px-4 py-3 rounded-xl bg-transparent border border-slate-800 hover:border-slate-600 active:opacity-90"
                    >
                      <Text className="text-sm font-medium text-slate-300">
                        Contact
                      </Text>
                    </Pressable>
                  </Link>
                </View>
              </View>
            </View>
          </Container>
        </View>

        {/* Quick Highlights Strip */}
        <View className="py-10 border-b border-slate-900">
          <Container>
            <View className="flex-col md:flex-row gap-4">
              {highlights.map((item) => {
                const isAmber = item.accent === "amber";
                return (
                  <View
                    key={item.id}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-5"
                  >
                    <View className="flex-row items-center gap-2 mb-2">
                      <View
                        className={`h-2 w-2 rounded-full ${
                          isAmber ? "bg-amber-400" : "bg-emerald-400"
                        }`}
                      />
                      <Text
                        className={`text-xs font-semibold uppercase tracking-wider ${
                          isAmber ? "text-amber-400" : "text-emerald-400"
                        }`}
                      >
                        {item.eyebrow}
                      </Text>
                    </View>
                    <Text className="text-lg font-bold text-slate-100">
                      {item.title}
                    </Text>
                    <Text className="text-sm text-slate-400 mt-1 leading-5">
                      {item.detail}
                    </Text>
                  </View>
                );
              })}
            </View>
          </Container>
        </View>

        {/* Core Tech Stack & Multidisciplinary Skills */}
        <View className="py-12 border-b border-slate-900">
          <Container>
            <SectionHeader
              eyebrow="Core Capabilities"
              title="Tech Stack & Field Discipline"
              subtitle="Bridging full-stack TypeScript development with operational rigor from hospitality service and Philippine Army Reserve leadership."
              accent="emerald"
            />

            <View className="flex-col md:flex-row gap-5">
              {skills.map((category) => {
                const isAmber = category.accent === "amber";
                return (
                  <View
                    key={category.id}
                    className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-5"
                  >
                    <View className="flex-row items-center gap-2.5 mb-2">
                      <View
                        className={`h-8 w-8 rounded-lg items-center justify-center border ${
                          isAmber
                            ? "bg-amber-500/10 border-amber-500/30"
                            : "bg-emerald-500/10 border-emerald-500/30"
                        }`}
                      >
                        <Ionicons
                          name={
                            category.id === "skills-software"
                              ? "code-slash"
                              : category.id === "skills-hospitality"
                                ? "restaurant-outline"
                                : "shield-outline"
                          }
                          size={16}
                          color={isAmber ? "#fbbf24" : "#34d399"}
                        />
                      </View>
                      <Text className="text-base font-bold text-slate-100 flex-1">
                        {category.title}
                      </Text>
                    </View>

                    <Text className="text-xs text-slate-400 leading-5 mb-4">
                      {category.subtitle}
                    </Text>

                    <View className="flex-row flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <View
                          key={skill}
                          className={`px-3 py-1.5 rounded-lg border ${
                            isAmber
                              ? "bg-amber-500/10 border-amber-500/25"
                              : "bg-emerald-500/10 border-emerald-500/25"
                          }`}
                        >
                          <Text
                            className={`text-xs font-semibold ${
                              isAmber ? "text-amber-300" : "text-emerald-300"
                            }`}
                          >
                            {skill}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                );
              })}
            </View>
          </Container>
        </View>

        {/* Featured Projects Grid */}
        <View className="py-12">
          <Container>
            <SectionHeader
              eyebrow="Selected Work"
              title="Featured Projects"
              subtitle="Cross-platform web and mobile builds crafted with React.js, Expo, Node.js, and strict TypeScript."
              accent="emerald"
              rightSlot={
                <Link href="/projects" asChild>
                  <Pressable
                    accessibilityRole="link"
                    className="flex-row items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50"
                  >
                    <Text className="text-sm font-semibold text-emerald-400">
                      All Projects
                    </Text>
                    <Feather name="arrow-right" size={14} color="#34d399" />
                  </Pressable>
                </Link>
              }
            />

            <View className="flex-col md:flex-row md:flex-wrap -mx-2.5">
              {featuredProjects.map((project) => (
                <View
                  key={project.slug}
                  className="w-full md:w-1/2 lg:w-1/3 px-2.5 mb-5 flex"
                >
                  <ProjectCard project={project} />
                </View>
              ))}
            </View>
          </Container>
        </View>

        {/* Footer */}
        <View className="border-t border-slate-900 py-8 mt-auto">
          <Container>
            <View className="flex-col sm:flex-row items-center justify-between gap-3">
              <Text className="text-xs text-slate-500 text-center sm:text-left">
                © {new Date().getFullYear()} {profile.fullName}. Built with Expo
                Router &amp; TypeScript.
              </Text>
              <View className="flex-row items-center gap-4">
                <Link href="/about" asChild>
                  <Pressable accessibilityRole="link">
                    <Text className="text-xs font-medium text-slate-400 hover:text-emerald-400">
                      Credentials
                    </Text>
                  </Pressable>
                </Link>
                <Link href="/projects" asChild>
                  <Pressable accessibilityRole="link">
                    <Text className="text-xs font-medium text-slate-400 hover:text-emerald-400">
                      Projects
                    </Text>
                  </Pressable>
                </Link>
                <Link href="/contact" asChild>
                  <Pressable accessibilityRole="link">
                    <Text className="text-xs font-medium text-slate-400 hover:text-emerald-400">
                      Contact
                    </Text>
                  </Pressable>
                </Link>
              </View>
            </View>
          </Container>
        </View>
      </ScrollView>
    </>
  );
}
