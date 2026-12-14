import Head from "expo-router/head";
import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, Text, View } from "react-native";
import { Container } from "../../components/Container";
import { ProjectCard } from "../../components/ProjectCard";
import { SectionHeader } from "../../components/SectionHeader";
import { usePortfolio } from "../../hooks/usePortfolio";

const ALL_TAG = "All";

export default function ProjectsScreen() {
  const { data, loading, error } = usePortfolio();
  const [selectedTag, setSelectedTag] = useState<string>(ALL_TAG);

  const availableTags = useMemo(() => {
    if (!data) {
      return [ALL_TAG];
    }
    const uniqueTags = new Set<string>();
    for (const project of data.projects) {
      for (const tag of project.techTags) {
        uniqueTags.add(tag);
      }
    }
    return [ALL_TAG, ...Array.from(uniqueTags).sort()];
  }, [data]);

  const filteredProjects = useMemo(() => {
    if (!data) {
      return [];
    }
    if (selectedTag === ALL_TAG) {
      return data.projects;
    }
    return data.projects.filter((project) =>
      project.techTags.includes(selectedTag)
    );
  }, [data, selectedTag]);

  if (loading && !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <ActivityIndicator size="large" color="#34d399" />
        <Text className="text-slate-400 text-sm mt-3">Loading projects...</Text>
      </View>
    );
  }

  if (error || !data) {
    return (
      <View className="flex-1 bg-slate-950 items-center justify-center p-6">
        <Text className="text-slate-100 text-lg font-bold">
          Unable to load projects
        </Text>
        <Text className="text-slate-400 text-sm mt-2 text-center">
          {error ?? "No projects were returned by the active data handler."}
        </Text>
      </View>
    );
  }

  const pageTitle = `Projects — ${data.profile.displayName}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={`Explore cross-platform Expo, React.js, Node.js, and TypeScript projects built by ${data.profile.displayName}.`}
        />
        <meta property="og:title" content={pageTitle} />
      </Head>

      <ScrollView className="flex-1 bg-slate-950">
        <Container className="py-8 sm:py-12">
          <SectionHeader
            eyebrow="Engineering Portfolio"
            title="Projects & Case Studies"
            subtitle="Filter builds by technology stack. Each project is architected with clean TypeScript contracts and static/cross-platform readiness."
            accent="emerald"
          />

          {/* Tech-Tag Filter Bar */}
          <View className="flex-row flex-wrap items-center gap-2 mb-8">
            {availableTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <Pressable
                  key={tag}
                  onPress={() => setSelectedTag(tag)}
                  accessibilityRole="button"
                  accessibilityState={{ selected: active }}
                  className={`px-3.5 py-2 rounded-xl border transition-colors ${
                    active
                      ? "bg-emerald-500 border-emerald-400"
                      : "bg-slate-900 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <Text
                    className={`text-xs sm:text-sm font-semibold ${
                      active ? "text-slate-950" : "text-slate-300"
                    }`}
                  >
                    {tag}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Filtered Count */}
          <Text className="text-xs font-medium text-slate-400 mb-4">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
            {selectedTag !== ALL_TAG ? ` tagged "${selectedTag}"` : ""}
          </Text>

          {/* Responsive Projects Grid */}
          {filteredProjects.length > 0 ? (
            <View className="flex-col md:flex-row md:flex-wrap -mx-2.5">
              {filteredProjects.map((project) => (
                <View
                  key={project.slug}
                  className="w-full md:w-1/2 lg:w-1/3 px-2.5 mb-5 flex"
                >
                  <ProjectCard project={project} />
                </View>
              ))}
            </View>
          ) : (
            <View className="bg-slate-900 border border-slate-800 rounded-2xl p-8 items-center">
              <Text className="text-slate-200 font-semibold text-base">
                No projects match &ldquo;{selectedTag}&rdquo;
              </Text>
              <Pressable
                onPress={() => setSelectedTag(ALL_TAG)}
                className="mt-4 px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-500/40"
              >
                <Text className="text-sm font-semibold text-emerald-400">
                  Reset Filter
                </Text>
              </Pressable>
            </View>
          )}
        </Container>
      </ScrollView>
    </>
  );
}
