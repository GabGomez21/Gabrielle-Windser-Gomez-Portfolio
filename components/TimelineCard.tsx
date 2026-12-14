import { Text, View } from "react-native";
import type { AccentTone } from "../types/portfolio";

export interface TimelineCardProps {
  title: string;
  organization: string;
  subline?: string;
  period: string;
  badge?: string;
  description: string;
  highlights?: readonly string[];
  accent?: AccentTone;
  isLast?: boolean;
}

export function TimelineCard({
  title,
  organization,
  subline,
  period,
  badge,
  description,
  highlights = [],
  accent = "emerald",
  isLast = false,
}: TimelineCardProps) {
  const dotClass =
    accent === "amber"
      ? "bg-amber-400 border-amber-500/40"
      : "bg-emerald-400 border-emerald-500/40";
  const badgeBgClass =
    accent === "amber"
      ? "bg-amber-500/10 border-amber-500/30"
      : "bg-emerald-500/10 border-emerald-500/30";
  const badgeTextClass =
    accent === "amber" ? "text-amber-400" : "text-emerald-400";
  const bulletColorClass =
    accent === "amber" ? "bg-amber-400" : "bg-emerald-400";

  return (
    <View className="flex-row gap-4">
      {/* Vertical timeline rail */}
      <View className="items-center pt-1.5">
        <View
          className={`h-3.5 w-3.5 rounded-full border-4 ${dotClass}`}
        />
        {!isLast ? (
          <View className="w-0.5 flex-1 bg-slate-800 my-1.5 min-h-[24px]" />
        ) : null}
      </View>

      {/* Card surface */}
      <View className={`flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-5 ${isLast ? "mb-0" : "mb-4"}`}>
        <View className="flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
          <View className="flex-1">
            <Text className="text-base sm:text-lg font-bold text-slate-100 leading-snug">
              {title}
            </Text>
            <Text className="text-sm font-semibold text-slate-300 mt-0.5">
              {organization}
            </Text>
            {subline ? (
              <Text className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {subline}
              </Text>
            ) : null}
          </View>

          <View className="flex-row flex-wrap items-center gap-2 sm:justify-end">
            {badge ? (
              <View className={`px-2.5 py-1 rounded-full border ${badgeBgClass}`}>
                <Text className={`text-xs font-semibold ${badgeTextClass}`}>
                  {badge}
                </Text>
              </View>
            ) : null}
            <View className="px-2.5 py-1 rounded-full bg-slate-950 border border-slate-800">
              <Text className="text-xs font-medium text-slate-300">
                {period}
              </Text>
            </View>
          </View>
        </View>

        <Text className="text-sm text-slate-400 mt-3 leading-6">
          {description}
        </Text>

        {highlights.length > 0 ? (
          <View className="mt-3.5 pt-3 border-t border-slate-800/80 gap-2">
            {highlights.map((item) => (
              <View key={item} className="flex-row items-start gap-2.5">
                <View
                  className={`h-1.5 w-1.5 rounded-full mt-2 shrink-0 ${bulletColorClass}`}
                />
                <Text className="text-sm text-slate-300 leading-5 flex-1">
                  {item}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </View>
  );
}
