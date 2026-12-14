import { Feather, Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link, useLocalSearchParams } from "expo-router";
import Head from "expo-router/head";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { Container } from "../../components/Container";
import { ExternalLink } from "../../components/ExternalLink";
import { useProject } from "../../hooks/usePortfolio";
import { portfolioHandler } from "../../services/portfolioHandler";

/**
 * Generates every static `/projects/[slug]` HTML page at build time during
 * `npx expo export --platform web` by querying the decoupled `portfolioHandler`.
 */
export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await portfolioHandler.getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export default function ProjectDetailScreen() {
  const params = useLocalSearchParams<{ slug?: string | string[] }>();
  const slug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const { project, loading, error } = useProject(slug);

  if (loading && !project) {
    return (
      <View className="flex-1 bg-light-surface items-center justify-center p-6">
        <ActivityIndicator size="large" color="#7800CE" />
        <Text className="text-light-on-surface-variant text-sm mt-3">
          Loading case study...
        </Text>
      </View>
    );
  }

  if (error || !project) {
    return (
      <>
        <Head>
          <title>Project Not Found — Gabrielle Gomez</title>
        </Head>
        <View className="flex-1 bg-light-surface items-center justify-center p-6">
          <Container className="items-center">
            <View className="h-14 w-14 rounded-2xl bg-light-surface-container-low border border-light-surface-container items-center justify-center mb-4">
              <Feather name="folder" size={24} color="#7800CE" />
            </View>
            <Text className="text-2xl font-bold text-light-on-surface text-center">
              Project Not Found
            </Text>
            <Text className="text-sm text-light-on-surface-variant mt-2 text-center max-w-md">
              {error ??
                "The requested project slug does not exist in the current portfolio dataset."}
            </Text>
            <Link href="/projects" asChild>
              <Pressable
                accessibilityRole="link"
                className="mt-6 flex-row items-center gap-2 px-5 py-3 rounded-lg bg-light-primary"
              >
                <Feather name="arrow-left" size={16} color="#FFFFFF" />
                <Text className="text-sm font-semibold text-light-on-primary">
                  Back to Portfolio
                </Text>
              </Pressable>
            </Link>
          </Container>
        </View>
      </>
    );
  }

  const pageTitle = `${project.title} — Gabrielle Gomez`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={project.shortSummary} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={project.shortSummary} />
        <meta property="og:type" content="article" />
      </Head>

      <ScrollView className="flex-1 bg-light-surface">
        <Container className="py-10 sm:py-14">
          {/* Back Navigation */}
          <Link href="/projects" asChild>
            <Pressable
              accessibilityRole="link"
              className="self-start flex-row items-center gap-2 px-4 py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant hover:border-light-primary mb-6"
            >
              <Feather name="arrow-left" size={15} color="#7800CE" />
              <Text className="text-sm font-semibold text-light-on-surface">
                Back to Portfolio
              </Text>
            </Pressable>
          </Link>

          {/* Header Metadata */}
          <View className="mb-8">
            <View className="flex-row flex-wrap items-center gap-2 mb-3">
              <View className="px-3.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant">
                <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
                  {project.categoryLabel}
                </Text>
              </View>
              <View className="px-3.5 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant">
                <Text className="text-xs font-semibold text-light-on-surface-variant">
                  {project.role} • {project.year}
                </Text>
              </View>
            </View>

            <Text className="text-3xl sm:text-4xl font-extrabold text-light-on-surface tracking-tight leading-tight">
              {project.title}
            </Text>

            <Text className="text-base sm:text-lg text-light-on-surface-variant mt-3 leading-7 max-w-3xl">
              {project.shortSummary}
            </Text>

            {/* Tech Tags */}
            <View className="flex-row flex-wrap gap-2 mt-5">
              {project.techTags.map((tag) => (
                <View
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/80"
                >
                  <Text className="text-xs font-semibold text-light-on-surface">
                    {tag}
                  </Text>
                </View>
              ))}
            </View>

            {/* External Action Buttons */}
            <View className="flex-row flex-wrap items-center gap-3 mt-6">
              <ExternalLink
                href={project.liveUrl}
                accessibilityLabel={`Open live demo for ${project.title}`}
                className="flex-row items-center gap-2 px-5 py-3 rounded-lg bg-light-primary hover:bg-light-primary-container active:opacity-90 shadow-sm"
              >
                <Feather name="external-link" size={16} color="#FFFFFF" />
                <Text className="text-sm font-semibold text-light-on-primary">
                  Live Demo
                </Text>
              </ExternalLink>

              <ExternalLink
                href={project.githubUrl}
                accessibilityLabel={`Open GitHub repository for ${project.title}`}
                className="flex-row items-center gap-2 px-5 py-3 rounded-lg bg-light-surface border border-light-outline-variant hover:bg-light-surface-container-low active:opacity-90"
              >
                <Ionicons name="logo-github" size={17} color="#1F1924" />
                <Text className="text-sm font-semibold text-light-on-surface">
                  GitHub Repository
                </Text>
              </ExternalLink>
            </View>
          </View>

          {/* Hero Banner */}
          <View className="w-full aspect-[16/9] rounded-3xl overflow-hidden bg-light-surface-container-low border border-light-surface-container shadow-sm mb-8">
            <Image
              source={{ uri: project.thumbnail }}
              contentFit="cover"
              transition={200}
              accessibilityLabel={`${project.title} showcase banner`}
              style={{ width: "100%", height: "100%" }}
            />
          </View>

          {/* Structured Case Study */}
          <View className="gap-5">
            <View className="bg-light-surface-container-low border border-light-surface-container rounded-2xl p-6">
              <Text className="text-xs font-semibold uppercase tracking-widest text-light-primary mb-2">
                01 • Problem Statement
              </Text>
              <Text className="text-sm sm:text-base text-light-on-surface leading-7">
                {project.fullDescription.problem}
              </Text>
            </View>

            <View className="bg-light-surface-container-lowest border border-light-surface-container rounded-2xl p-6 shadow-sm">
              <Text className="text-xs font-semibold uppercase tracking-widest text-light-primary mb-2">
                02 • System Architecture
              </Text>
              <Text className="text-sm sm:text-base text-light-on-surface leading-7">
                {project.fullDescription.architecture}
              </Text>
            </View>

            <View className="bg-light-surface-container-low border border-light-surface-container rounded-2xl p-6">
              <Text className="text-xs font-semibold uppercase tracking-widest text-light-primary mb-3">
                03 • Key Features
              </Text>
              <View className="gap-3">
                {project.fullDescription.keyFeatures.map((feature) => (
                  <View key={feature} className="flex-row items-start gap-3">
                    <View className="h-5 w-5 rounded-full bg-light-primary items-center justify-center mt-0.5 shrink-0">
                      <Feather name="check" size={12} color="#FFFFFF" />
                    </View>
                    <Text className="text-sm sm:text-base text-light-on-surface leading-6 flex-1">
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="bg-light-surface-container-lowest border border-light-surface-container rounded-2xl p-6 shadow-sm">
              <Text className="text-xs font-semibold uppercase tracking-widest text-light-tertiary mb-2">
                04 • Outcome &amp; Impact
              </Text>
              <Text className="text-sm sm:text-base text-light-on-surface leading-7">
                {project.fullDescription.outcome}
              </Text>
            </View>
          </View>
        </Container>
      </ScrollView>
    </>
  );
}
