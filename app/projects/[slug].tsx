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
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <ActivityIndicator size="large" color="#34d399" />
        <Text className="text-slate-400 text-sm mt-3">
          Loading case study...
        </Text>
      </View>
    );
  }

  if (error || !project) {
    return (
      <>
        <Head>
          <title>Project Not Found — Gabrielle Windser Gomez</title>
        </Head>
        <View className="flex-1 bg-slate-950 items-center justify-center p-6">
          <Container className="items-center">
            <View className="h-14 w-14 rounded-2xl bg-slate-900 border border-slate-800 items-center justify-center mb-4">
              <Feather name="folder" size={24} color="#94a3b8" />
            </View>
            <Text className="text-2xl font-bold text-slate-100 text-center">
              Project Not Found
            </Text>
            <Text className="text-sm text-slate-400 mt-2 text-center max-w-md">
              {error ??
                "The requested project slug does not exist in the current portfolio dataset."}
            </Text>
            <Link href="/projects" asChild>
              <Pressable
                accessibilityRole="link"
                className="mt-6 flex-row items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500"
              >
                <Feather name="arrow-left" size={16} color="#020617" />
                <Text className="text-sm font-bold text-slate-950">
                  Back to Projects
                </Text>
              </Pressable>
            </Link>
          </Container>
        </View>
      </>
    );
  }

  const pageTitle = `${project.title} — Gabrielle Windser Gomez`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={project.shortSummary} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={project.shortSummary} />
        <meta property="og:type" content="article" />
      </Head>

      <ScrollView className="flex-1 bg-slate-950">
        <Container className="py-8 sm:py-12">
          {/* Back Navigation */}
          <Link href="/projects" asChild>
            <Pressable
              accessibilityRole="link"
              className="self-start flex-row items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 mb-6"
            >
              <Feather name="arrow-left" size={15} color="#34d399" />
              <Text className="text-sm font-semibold text-slate-200">
                Back to Projects
              </Text>
            </Pressable>
          </Link>

          {/* Header Metadata */}
          <View className="mb-6">
            <View className="flex-row flex-wrap items-center gap-2 mb-3">
              <View className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35">
                <Text className="text-xs font-semibold text-emerald-400">
                  {project.role}
                </Text>
              </View>
              <View className="px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
                <Text className="text-xs font-medium text-slate-300">
                  {project.year}
                </Text>
              </View>
            </View>

            <Text className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight leading-tight">
              {project.title}
            </Text>

            <Text className="text-base sm:text-lg text-slate-400 mt-3 leading-7 max-w-3xl">
              {project.shortSummary}
            </Text>

            {/* Tech Tags */}
            <View className="flex-row flex-wrap gap-2 mt-5">
              {project.techTags.map((tag) => (
                <View
                  key={tag}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800"
                >
                  <Text className="text-xs font-semibold text-emerald-300">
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
                className="flex-row items-center gap-2 px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:opacity-90"
              >
                <Feather name="external-link" size={16} color="#020617" />
                <Text className="text-sm font-bold text-slate-950">
                  Live Demo
                </Text>
              </ExternalLink>

              <ExternalLink
                href={project.githubUrl}
                accessibilityLabel={`Open GitHub repository for ${project.title}`}
                className="flex-row items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 active:opacity-90"
              >
                <Ionicons name="logo-github" size={17} color="#f1f5f9" />
                <Text className="text-sm font-semibold text-slate-100">
                  GitHub Repository
                </Text>
              </ExternalLink>
            </View>
          </View>

          {/* Hero Banner */}
          <View className="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-slate-900 border border-slate-800 mb-8">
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
            <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Text className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                01 • Problem Statement
              </Text>
              <Text className="text-sm sm:text-base text-slate-300 leading-7">
                {project.fullDescription.problem}
              </Text>
            </View>

            <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Text className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">
                02 • System Architecture
              </Text>
              <Text className="text-sm sm:text-base text-slate-300 leading-7">
                {project.fullDescription.architecture}
              </Text>
            </View>

            <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Text className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-3">
                03 • Key Features
              </Text>
              <View className="gap-3">
                {project.fullDescription.keyFeatures.map((feature) => (
                  <View key={feature} className="flex-row items-start gap-3">
                    <View className="h-5 w-5 rounded-full bg-emerald-500/15 border border-emerald-500/40 items-center justify-center mt-0.5 shrink-0">
                      <Feather name="check" size={12} color="#34d399" />
                    </View>
                    <Text className="text-sm sm:text-base text-slate-300 leading-6 flex-1">
                      {feature}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            <View className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
              <Text className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
                04 • Outcome &amp; Impact
              </Text>
              <Text className="text-sm sm:text-base text-slate-300 leading-7">
                {project.fullDescription.outcome}
              </Text>
            </View>
          </View>
        </Container>
      </ScrollView>
    </>
  );
}
