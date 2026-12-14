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
          Unable to load projects
        </Text>
        <Text className="text-light-on-surface-variant text-sm mt-2 text-center">
          {error ?? "No projects were returned by the active data handler."}
        </Text>
      </View>
    );
  }

  const pageTitle = `Portfolio — ${data.profile.displayName}`;

  return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta
          name="description"
          content={`Explore cross-platform Expo, React.js, Node.js, and TypeScript case studies built by ${data.profile.displayName}.`}
        />
        <meta property="og:title" content={pageTitle} />
      </Head>

      <ScrollView className="flex-1 bg-light-surface-container-low/40">
        <Container className="py-10 sm:py-14">
          <SectionHeader
            eyebrow="PORTFOLIO HIGHLIGHTS"
            title="Featured Work & Case Studies"
            subtitle="Filter builds by technology stack. Every case study is backed by strict TypeScript models and decoupled repository architecture."
          />

          {/* Tech-Tag Filter Chips */}
          <View className="flex-row flex-wrap items-center gap-2 mb-6">
            {availableTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <Pressable
                  key={tag}
                  onPress={() => setSelectedTag(tag)}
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
                    {tag}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text className="text-xs font-medium text-light-on-surface-variant mb-5">
            Showing {filteredProjects.length}{" "}
            {filteredProjects.length === 1 ? "project" : "projects"}
            {selectedTag !== ALL_TAG ? ` tagged "${selectedTag}"` : ""}
          </Text>

          {filteredProjects.length > 0 ? (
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
          ) : (
            <View className="bg-light-surface-container-lowest border border-light-surface-container rounded-2xl p-8 items-center">
              <Text className="text-light-on-surface font-semibold text-base">
                No projects match &ldquo;{selectedTag}&rdquo;
              </Text>
              <Pressable
                onPress={() => setSelectedTag(ALL_TAG)}
                className="mt-4 px-4 py-2 rounded-full bg-light-primary"
              >
                <Text className="text-sm font-semibold text-light-on-primary">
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
