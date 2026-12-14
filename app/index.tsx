import { Feather, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link } from "expo-router";
import Head from "expo-router/head";
import { useMemo, useState, type ComponentProps } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { Container } from "../components/Container";
import { ExternalLink } from "../components/ExternalLink";
import { ProjectCard } from "../components/ProjectCard";
import { SectionHeader } from "../components/SectionHeader";
import { usePortfolio } from "../hooks/usePortfolio";
import type { ProjectCategory } from "../types/portfolio";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

type FilterOption = "all" | ProjectCategory;

const PROJECT_FILTERS: readonly { id: FilterOption; label: string }[] = [
  { id: "all", label: "All" },
  { id: "tech", label: "Tech & Data" },
  { id: "culinary", label: "Culinary" },
  { id: "ops", label: "Operations" },
];

const ABOUT_CHIPS: readonly { icon: IoniconName; label: string }[] = [
  { icon: "code-slash-outline", label: "Computer Science" },
  { icon: "bar-chart-outline", label: "Data Analytics" },
  { icon: "restaurant-outline", label: "Culinary & F&B" },
  { icon: "medkit-outline", label: "Combat Medic & Lead" },
];

export default function HomeScreen() {
  const { data, loading, error } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("all");

  const filteredProjects = useMemo(() => {
    if (!data) {
      return [];
    }
    if (selectedCategory === "all") {
      return data.projects;
    }
    return data.projects.filter(
      (project) => project.category === selectedCategory
    );
  }, [data, selectedCategory]);

  if (loading && !data) {
    return (
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <ActivityIndicator size="large" color="#7800CE" />
        <Text className="text-light-on-surface-variant text-sm mt-3">
          Loading portfolio...
        </Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <Text className="text-light-on-surface text-lg font-bold">
          Unable to load portfolio
        </Text>
        <Text className="text-light-on-surface-variant text-sm mt-2 text-center">
          {error ?? "No portfolio records were returned by the active handler."}
        </Text>
      </View>
    );
  }

  const { profile, highlights, education, experience, certifications, socialLinks } =
    data;

  const emailLink =
    socialLinks.find((link) => link.platform === "email")?.url ??
    "mailto:gabrielle.gomez@example.com";

  const militaryRole = experience.find((item) => item.category === "military");
  const campusRoles = experience.filter((item) => item.category === "campus");
  const hospitalityRole = experience.find(
    (item) => item.category === "hospitality"
  );
  const leadershipSeminar = certifications.find(
    (item) => item.category === "leadership"
  );
  const credentialCards = certifications.filter(
    (item) => item.category !== "leadership"
  );

  const pageTitle = `${profile.displayName} — Portfolio`;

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
        className="flex-1 bg-light-surface"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        {/* Hero Section */}
        <View className="relative overflow-hidden bg-light-surface py-12 sm:py-16">
          {/* Soft pastel lavender-to-mint atmospheric backdrop on desktop right */}
          <View
            pointerEvents="none"
            className="hidden lg:flex absolute top-0 bottom-0 right-0 w-1/2 bg-lavender-glow/55"
          />
          <View
            pointerEvents="none"
            className="hidden lg:flex absolute bottom-0 right-0 w-2/5 h-64 bg-mint-glow/75 rounded-tl-full"
          />

          <Container>
            <View className="flex-col lg:flex-row items-center gap-10 lg:gap-12">
              {/* Left Column: Intro + CTAs + 3 KPI Stat Cards */}
              <View className="w-full lg:flex-1">
                <Text className="text-4xl sm:text-5xl font-extrabold text-light-on-surface tracking-tight leading-tight">
                  Hello, I&apos;m{"\n"}
                  {profile.displayName}
                </Text>

                <Text className="text-base sm:text-lg text-light-on-surface-variant mt-4 leading-7 max-w-2xl">
                  {profile.shortIntro}
                </Text>

                {/* Primary & Secondary Buttons */}
                <View className="flex-row flex-wrap items-center gap-3.5 mt-7">
                  <Link href="/contact" asChild>
                    <Pressable
                      accessibilityRole="link"
                      className="px-6 py-3.5 rounded-lg bg-light-primary hover:bg-light-primary-container active:opacity-90 shadow-sm"
                    >
                      <Text className="text-sm sm:text-base font-semibold text-light-on-primary">
                        Say Hello!
                      </Text>
                    </Pressable>
                  </Link>

                  <Link href="/projects" asChild>
                    <Pressable
                      accessibilityRole="link"
                      className="px-6 py-3.5 rounded-lg border border-light-outline-variant bg-light-surface hover:bg-light-surface-container-low active:opacity-90"
                    >
                      <Text className="text-sm sm:text-base font-semibold text-light-on-surface">
                        Explore Work
                      </Text>
                    </Pressable>
                  </Link>
                </View>

                {/* 3-Column KPI Stat Strip */}
                <View className="flex-col sm:flex-row gap-3 mt-9">
                  {highlights.map((stat) => (
                    <View
                      key={stat.id}
                      className="flex-1 bg-light-surface-container-low rounded-xl px-4 py-5 items-center justify-center border border-light-surface-container"
                    >
                      <Text className="text-2xl sm:text-3xl font-extrabold text-light-on-surface">
                        {stat.metric}
                      </Text>
                      <Text className="text-xs sm:text-sm text-light-on-surface-variant text-center mt-1">
                        {stat.title}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              {/* Right Column: Elevated Portrait Card */}
              <View className="w-full max-w-md lg:w-[420px] shrink-0">
                <View className="bg-light-surface-container-lowest rounded-3xl p-2.5 shadow-xl border border-light-surface-container">
                  <View className="w-full h-96 lg:h-[440px] rounded-2xl overflow-hidden bg-light-surface-container-lowest">
                    <Image
                      source={profile.avatarSource}
                      contentFit="cover"
                      contentPosition="top"
                      transition={200}
                      accessibilityLabel={`Formal portrait of ${profile.fullName}`}
                      style={{ width: "100%", height: "100%" }}
                    />
                  </View>
                </View>
              </View>
            </View>
          </Container>
        </View>

        {/* About & Education Journey Section */}
        <View className="bg-light-surface-container-low/60 border-t border-light-surface-container py-16">
          <Container>
            <View className="flex-col lg:flex-row items-start gap-8 lg:gap-10">
              {/* Left: Bio & Discipline Chips */}
              <View className="w-full lg:w-5/12">
                <Text className="text-xs font-semibold uppercase tracking-widest text-light-primary mb-2">
                  ABOUT ME
                </Text>
                <Text className="text-2xl sm:text-3xl font-bold text-light-on-surface tracking-tight leading-snug">
                  Curious builder, reliable teammate, and servant leader
                </Text>

                <Text className="text-sm sm:text-base text-light-on-surface-variant mt-4 leading-7">
                  Hi! I&apos;m {profile.fullName}—you can call me{" "}
                  {profile.nicknames.slice(0, -1).join(", ")}, or{" "}
                  {profile.nicknames[profile.nicknames.length - 1]}. Born on{" "}
                  {profile.dateOfBirth} ({profile.age}), I&apos;m pursuing my
                  Bachelor of Science in Computer Science while staying active
                  in campus sports operations, culinary service, and the
                  Philippine Army Reserve Force.
                </Text>

                <View className="flex-row flex-wrap gap-2.5 mt-6">
                  {ABOUT_CHIPS.map((chip) => (
                    <View
                      key={chip.label}
                      className="flex-row items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant"
                    >
                      <Ionicons name={chip.icon} size={15} color="#7800CE" />
                      <Text className="text-xs sm:text-sm font-semibold text-light-on-surface">
                        {chip.label}
                      </Text>
                    </View>
                  ))}
                </View>

                <Link href="/about" asChild>
                  <Pressable
                    accessibilityRole="link"
                    className="self-start flex-row items-center gap-1.5 mt-6"
                  >
                    <Text className="text-sm font-semibold text-light-primary">
                      View Full Credentials &amp; Timelines
                    </Text>
                    <Feather name="arrow-right" size={15} color="#7800CE" />
                  </Pressable>
                </Link>
              </View>

              {/* Right: Education Journey Card (2x2 Grid) */}
              <View className="w-full lg:flex-1 bg-light-surface-container-lowest rounded-3xl p-6 sm:p-8 shadow-sm border border-light-surface-container">
                <View className="flex-row items-center justify-between gap-3 mb-6">
                  <Text className="text-xl font-bold text-light-on-surface">
                    Education Journey
                  </Text>
                  <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                    2018 – PRESENT
                  </Text>
                </View>

                <View className="flex-col sm:flex-row sm:flex-wrap -mx-2">
                  {education.map((edu, index) => (
                    <View
                      key={edu.id}
                      className="w-full sm:w-1/2 px-2 mb-4 flex"
                    >
                      <View className="flex-1 rounded-2xl bg-light-surface-container-low p-4 border border-light-surface-container justify-between">
                        <View>
                          <Text
                            className={`text-[11px] font-semibold uppercase tracking-wider mb-1 ${
                              index === 0
                                ? "text-light-primary"
                                : "text-light-on-surface-variant"
                            }`}
                          >
                            {edu.status}
                          </Text>
                          <Text className="text-base font-bold text-light-on-surface leading-snug">
                            {edu.institution}
                          </Text>
                        </View>
                        <Text className="text-xs sm:text-sm text-light-on-surface-variant mt-2.5 leading-5">
                          {edu.degree}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </Container>
        </View>

        {/* Experience & Service Section (2x2 Grid) */}
        <View className="bg-light-surface py-16">
          <Container>
            <SectionHeader
              eyebrow="EXPERIENCE & SERVICE"
              title="Leadership across technology, hospitality, and reserve service"
            />

            <View className="flex-col md:flex-row md:flex-wrap -mx-3">
              {/* Card 1: Reserve Force */}
              {militaryRole ? (
                <View className="w-full md:w-1/2 px-3 mb-6 flex">
                  <View className="flex-1 bg-light-surface-container-low rounded-2xl p-6 border border-light-surface-container">
                    <View className="flex-row items-center justify-between gap-3 mb-4">
                      <View className="w-10 h-10 rounded-lg bg-light-primary items-center justify-center">
                        <Ionicons
                          name="shield-checkmark-outline"
                          size={20}
                          color="#FFFFFF"
                        />
                      </View>
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                        {militaryRole.badge}
                      </Text>
                    </View>
                    <Text className="text-lg font-bold text-light-on-surface">
                      Combat Medic &amp; Platoon Leader
                    </Text>
                    <Text className="text-xs sm:text-sm font-medium text-light-on-surface-variant mt-1">
                      {militaryRole.organization} • {militaryRole.unitOrOffice}
                    </Text>
                    <Text className="text-sm text-light-on-surface-variant mt-3 leading-6">
                      {militaryRole.summary}
                    </Text>
                  </View>
                </View>
              ) : null}

              {/* Card 2: PE Dept & Sport Center + ACES */}
              {campusRoles.length > 0 ? (
                <View className="w-full md:w-1/2 px-3 mb-6 flex">
                  <View className="flex-1 bg-light-surface-container-low rounded-2xl p-6 border border-light-surface-container">
                    <View className="flex-row items-center justify-between gap-3 mb-4">
                      <View className="w-10 h-10 rounded-lg bg-light-primary items-center justify-center">
                        <Ionicons
                          name="basketball-outline"
                          size={20}
                          color="#FFFFFF"
                        />
                      </View>
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                        CAMPUS OPERATIONS
                      </Text>
                    </View>
                    <Text className="text-lg font-bold text-light-on-surface">
                      Staff &amp; Operation Committee
                    </Text>
                    <Text className="text-xs sm:text-sm font-medium text-light-on-surface-variant mt-1">
                      PE Dept. &amp; Sport Center Development Office • ACES
                      Association
                    </Text>
                    <Text className="text-sm text-light-on-surface-variant mt-3 leading-6">
                      Supporting facility scheduling, event logistics, and
                      student coordination under Sports Director Dr. Jennifer G.
                      Delacruz and ACES.
                    </Text>
                  </View>
                </View>
              ) : null}

              {/* Card 3: Culinary */}
              {hospitalityRole ? (
                <View className="w-full md:w-1/2 px-3 mb-6 flex">
                  <View className="flex-1 bg-light-surface-container-low rounded-2xl p-6 border border-light-surface-container">
                    <View className="flex-row items-center justify-between gap-3 mb-4">
                      <View className="w-10 h-10 rounded-lg bg-light-primary items-center justify-center">
                        <Ionicons
                          name="restaurant-outline"
                          size={20}
                          color="#FFFFFF"
                        />
                      </View>
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                        {hospitalityRole.badge}
                      </Text>
                    </View>
                    <Text className="text-lg font-bold text-light-on-surface">
                      {hospitalityRole.role}
                    </Text>
                    <Text className="text-xs sm:text-sm font-medium text-light-on-surface-variant mt-1">
                      {hospitalityRole.organization}
                    </Text>
                    <Text className="text-sm text-light-on-surface-variant mt-3 leading-6">
                      {hospitalityRole.summary}
                    </Text>
                  </View>
                </View>
              ) : null}

              {/* Card 4: Leadership & Youth Advocacy */}
              {leadershipSeminar ? (
                <View className="w-full md:w-1/2 px-3 mb-6 flex">
                  <View className="flex-1 bg-light-surface-container-low rounded-2xl p-6 border border-light-surface-container">
                    <View className="flex-row items-center justify-between gap-3 mb-4">
                      <View className="w-10 h-10 rounded-lg bg-light-primary items-center justify-center">
                        <Ionicons
                          name="megaphone-outline"
                          size={20}
                          color="#FFFFFF"
                        />
                      </View>
                      <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                        {leadershipSeminar.dateOrStatus}
                      </Text>
                    </View>
                    <Text className="text-lg font-bold text-light-on-surface">
                      Leadership &amp; Youth Advocacy
                    </Text>
                    <Text className="text-xs sm:text-sm font-medium text-light-on-surface-variant mt-1">
                      {leadershipSeminar.title}
                    </Text>
                    <Text className="text-sm text-light-on-surface-variant mt-3 leading-6">
                      {leadershipSeminar.description}
                    </Text>
                  </View>
                </View>
              ) : null}
            </View>
          </Container>
        </View>

        {/* Featured Portfolio & Projects Section */}
        <View className="bg-light-surface-container-low/60 border-t border-light-surface-container py-16">
          <Container>
            <SectionHeader
              eyebrow="PORTFOLIO HIGHLIGHTS"
              title="Featured Work & Case Studies"
              rightSlot={
                <View className="flex-row flex-wrap items-center gap-2">
                  {PROJECT_FILTERS.map((filter) => {
                    const active = selectedCategory === filter.id;
                    return (
                      <Pressable
                        key={filter.id}
                        onPress={() => setSelectedCategory(filter.id)}
                        accessibilityRole="button"
                        accessibilityState={{ selected: active }}
                        className={`px-4 py-2 rounded-full border transition-colors ${
                          active
                            ? "bg-light-primary border-light-primary"
                            : "bg-light-surface-container-lowest border-light-outline-variant hover:bg-light-surface-container"
                        }`}
                      >
                        <Text
                          className={`text-xs sm:text-sm font-semibold ${
                            active
                              ? "text-light-on-primary"
                              : "text-light-on-surface"
                          }`}
                        >
                          {filter.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              }
            />

            <View className="flex-col md:flex-row md:flex-wrap -mx-3">
              {filteredProjects.map((project) => (
                <View
                  key={project.slug}
                  className="w-full md:w-1/2 lg:w-1/3 px-3 mb-6 flex"
                >
                  <ProjectCard project={project} />
                </View>
              ))}
            </View>
          </Container>
        </View>

        {/* Verified Skills & National Certificates Section */}
        <View className="bg-light-surface py-16">
          <Container>
            <SectionHeader
              eyebrow="CERTIFICATIONS"
              title="Verified Skills & National Certificates"
            />

            <View className="flex-col md:flex-row gap-6">
              {credentialCards.map((cert) => {
                const iconName: IoniconName =
                  cert.id === "cert-data-analytics"
                    ? "stats-chart-outline"
                    : cert.id === "cert-tesda-fb"
                      ? "restaurant-outline"
                      : "shield-checkmark-outline";

                return (
                  <View
                    key={cert.id}
                    className="flex-1 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-6"
                  >
                    <View className="w-11 h-11 rounded-xl bg-light-surface-container-low items-center justify-center mb-4">
                      <Ionicons name={iconName} size={22} color="#7800CE" />
                    </View>
                    <Text className="text-lg font-bold text-light-on-surface leading-snug">
                      {cert.title}
                    </Text>
                    <Text className="text-sm text-light-on-surface-variant mt-2 leading-6">
                      {cert.description}
                    </Text>
                  </View>
                );
              })}
            </View>
          </Container>
        </View>

        {/* Contact CTA & Quick Details Section */}
        <View className="bg-light-surface-container-low border-t border-light-surface-container py-16">
          <Container>
            <View className="bg-light-surface-container-lowest rounded-3xl p-6 sm:p-10 shadow-md border border-light-surface-container flex-col lg:flex-row items-center gap-8 lg:gap-10">
              <View className="w-full lg:flex-1">
                <Text className="text-xs font-semibold uppercase tracking-widest text-light-primary mb-2">
                  GET IN TOUCH
                </Text>
                <Text className="text-2xl sm:text-3xl font-bold text-light-on-surface tracking-tight leading-snug">
                  Let&apos;s collaborate on your next project or team
                </Text>
                <Text className="text-sm sm:text-base text-light-on-surface-variant mt-3 leading-6 max-w-xl">
                  {profile.availabilityNote}
                </Text>

                <View className="flex-row flex-wrap items-center gap-4 mt-6">
                  <ExternalLink
                    href={emailLink}
                    accessibilityLabel="Send email to Gabrielle Gomez"
                    className="flex-row items-center gap-2 px-6 py-3.5 rounded-lg bg-light-primary hover:bg-light-primary-container active:opacity-90 shadow-sm"
                  >
                    <Ionicons name="mail-outline" size={18} color="#FFFFFF" />
                    <Text className="text-sm sm:text-base font-semibold text-light-on-primary">
                      Say Hello!
                    </Text>
                  </ExternalLink>

                  <Text className="text-sm text-light-on-surface-variant">
                    Caloocan / CAMANAVA, Philippines
                  </Text>
                </View>
              </View>

              {/* Quick Details Card */}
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
          </Container>
        </View>

        {/* Footer */}
        <View className="bg-light-surface border-t border-light-surface-container py-6 mt-auto">
          <Container>
            <View className="flex-col sm:flex-row items-center justify-between gap-3">
              <View className="flex-row items-center gap-2.5">
                <View className="w-8 h-8 rounded-full bg-light-primary items-center justify-center">
                  <Text className="text-light-on-primary font-bold text-sm">
                    {profile.brandMark}
                  </Text>
                </View>
                <Text className="text-sm text-light-on-surface-variant font-medium">
                  {profile.fullName}
                </Text>
              </View>
              <Text className="text-sm text-light-on-surface-variant">
                © {new Date().getFullYear()} {profile.brandLabel} Gomez. Built
                with care.
              </Text>
            </View>
          </Container>
        </View>
      </ScrollView>
    </>
  );
}
