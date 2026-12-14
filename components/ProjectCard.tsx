import { Feather } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";
import type { ProjectItem } from "../types/portfolio";

export interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={{
        pathname: "/projects/[slug]",
        params: { slug: project.slug },
      }}
      asChild
    >
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`View case study for ${project.title}`}
        className="flex-1 bg-light-surface-container-lowest border border-light-surface-container rounded-2xl p-5 shadow-sm hover:border-light-primary/40 active:opacity-95 transition-colors justify-between"
      >
        <View>
          <View className="w-full aspect-[16/10] bg-light-surface-container-low rounded-xl overflow-hidden mb-4 border border-light-surface-container">
            <Image
              source={{ uri: project.thumbnail }}
              contentFit="cover"
              transition={200}
              accessibilityLabel={`${project.title} preview banner`}
              style={{ width: "100%", height: "100%" }}
            />
          </View>

          <View className="flex-row items-center justify-between gap-2 mb-1.5">
            <Text className="text-xs font-semibold uppercase tracking-wider text-light-primary">
              {project.categoryLabel}
            </Text>
            <Text className="text-xs font-medium text-light-on-surface-variant">
              {project.year}
            </Text>
          </View>

          <Text className="text-lg font-bold text-light-on-surface leading-snug">
            {project.title}
          </Text>

          <Text className="text-sm text-light-on-surface-variant mt-2 leading-6">
            {project.shortSummary}
          </Text>
        </View>

        <View className="mt-5 pt-4 border-t border-light-surface-container">
          <View className="flex-row flex-wrap gap-1.5 mb-4">
            {project.techTags.map((tag) => (
              <View
                key={tag}
                className="px-2.5 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/60"
              >
                <Text className="text-[11px] font-semibold text-light-on-surface">
                  {tag}
                </Text>
              </View>
            ))}
          </View>

          <View className="flex-row items-center gap-1.5">
            <Text className="text-sm font-semibold text-light-primary">
              View Case Study
            </Text>
            <Feather name="arrow-right" size={15} color="#7800CE" />
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
