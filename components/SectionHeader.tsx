import type { ReactNode } from "react";
import { Text, View } from "react-native";
import type { AccentTone } from "../types/portfolio";

export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  accent?: AccentTone;
  rightSlot?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  accent = "primary",
  rightSlot,
  className = "",
}: SectionHeaderProps) {
  const eyebrowColor =
    accent === "tertiary" ? "text-light-tertiary" : "text-light-primary";

  return (
    <View
      className={`flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8 ${className}`}
    >
      <View className="flex-1">
        <Text
          className={`text-xs font-semibold uppercase tracking-widest mb-2 ${eyebrowColor}`}
        >
          {eyebrow}
        </Text>
        <Text className="text-2xl sm:text-3xl lg:text-4xl font-bold text-light-on-surface tracking-tight leading-tight">
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-sm sm:text-base text-light-on-surface-variant mt-2.5 leading-6 max-w-2xl">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {rightSlot ? <View className="shrink-0">{rightSlot}</View> : null}
    </View>
  );
}
