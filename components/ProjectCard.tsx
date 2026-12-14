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
        className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden hover:border-emerald-500/60 active:opacity-90 transition-colors"
      >
        <View className="w-full aspect-[16/9] bg-slate-950 border-b border-slate-800 overflow-hidden">
          <Image
            source={{ uri: project.thumbnail }}
            contentFit="cover"
            transition={200}
            accessibilityLabel={`${project.title} preview banner`}
            style={{ width: "100%", height: "100%" }}
          />
        </View>

        <View className="p-5 flex-1 justify-between">
          <View>
            <View className="flex-row items-center justify-between gap-2 mb-2">
              <Text className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                {project.role}
              </Text>
              <Text className="text-xs font-medium text-slate-400 bg-slate-950 px-2.5 py-0.5 rounded-full border border-slate-800">
                {project.year}
              </Text>
            </View>

            <Text className="text-lg font-bold text-slate-100 leading-snug">
              {project.title}
            </Text>

            <Text className="text-sm text-slate-400 mt-2 leading-6">
              {project.shortSummary}
            </Text>
          </View>

          <View className="mt-4 pt-4 border-t border-slate-800/80">
            <View className="flex-row flex-wrap gap-1.5 mb-3">
              {project.techTags.map((tag) => (
                <View
                  key={tag}
                  className="px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800"
                >
                  <Text className="text-xs font-medium text-slate-300">
                    {tag}
                  </Text>
                </View>
              ))}
            </View>

            <View className="flex-row items-center gap-1.5">
              <Text className="text-sm font-semibold text-emerald-400">
                View Case Study
              </Text>
              <Feather name="arrow-right" size={15} color="#34d399" />
            </View>
          </View>
        </View>
      </Pressable>
    </Link>
  );
}
