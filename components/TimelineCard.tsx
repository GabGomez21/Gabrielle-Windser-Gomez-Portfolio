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
  accent = "primary",
  isLast = false,
}: TimelineCardProps) {
  const isTertiary = accent === "tertiary";
  const dotClass = isTertiary
    ? "bg-light-tertiary border-light-tertiary-container/40"
    : "bg-light-primary border-light-secondary-container";
  const badgeBgClass = isTertiary
    ? "bg-light-tertiary-container/15 border-light-tertiary/30"
    : "bg-light-surface-container-lowest border-light-outline-variant";
  const badgeTextClass = isTertiary
    ? "text-light-tertiary"
    : "text-light-primary";
  const bulletColorClass = isTertiary
    ? "bg-light-tertiary"
    : "bg-light-primary";

  return (
    <View className="flex-row gap-4">
      {/* Vertical timeline rail */}
      <View className="items-center pt-2">
        <View className={`h-3.5 w-3.5 rounded-full border-4 ${dotClass}`} />
        {!isLast ? (
          <View className="w-0.5 flex-1 bg-light-outline-variant my-1.5 min-h-[24px]" />
        ) : null}
      </View>

      {/* Card surface */}
      <View
        className={`flex-1 bg-light-surface-container-low border border-light-surface-container rounded-2xl p-5 sm:p-6 ${
          isLast ? "mb-0" : "mb-4"
        }`}
      >
        <View className="flex-col sm:flex-row sm:items-start sm:justify-between gap-2.5">
          <View className="flex-1">
            <Text className="text-base sm:text-lg font-bold text-light-on-surface leading-snug">
              {title}
            </Text>
            <Text className="text-sm font-semibold text-light-secondary mt-0.5">
              {organization}
            </Text>
            {subline ? (
              <Text className="text-xs sm:text-sm text-light-on-surface-variant mt-0.5">
                {subline}
              </Text>
            ) : null}
          </View>

          <View className="flex-row flex-wrap items-center gap-2 sm:justify-end">
            {badge ? (
              <View className={`px-3 py-1 rounded-full border ${badgeBgClass}`}>
                <Text className={`text-xs font-semibold ${badgeTextClass}`}>
                  {badge}
                </Text>
              </View>
            ) : null}
            <View className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/80">
              <Text className="text-xs font-medium text-light-on-surface-variant">
                {period}
              </Text>
            </View>
          </View>
        </View>

        <Text className="text-sm text-light-on-surface-variant mt-3 leading-6">
          {description}
        </Text>

        {highlights.length > 0 ? (
          <View className="mt-4 pt-3.5 border-t border-light-outline-variant/40 gap-2">
            {highlights.map((item) => (
              <View key={item} className="flex-row items-start gap-2.5">
                <View
                  className={`h-1.5 w-1.5 rounded-full mt-2 shrink-0 ${bulletColorClass}`}
                />
                <Text className="text-sm text-light-on-surface leading-5 flex-1">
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
