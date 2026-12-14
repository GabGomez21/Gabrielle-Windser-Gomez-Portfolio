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
  accent = "emerald",
  rightSlot,
  className = "",
}: SectionHeaderProps) {
  const eyebrowColor =
    accent === "amber" ? "text-amber-400" : "text-emerald-400";
  const barColor = accent === "amber" ? "bg-amber-400" : "bg-emerald-400";

  return (
    <View
      className={`flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6 ${className}`}
    >
      <View className="flex-1">
        <View className="flex-row items-center gap-2 mb-1.5">
          <View className={`h-1.5 w-6 rounded-full ${barColor}`} />
          <Text
            className={`text-xs font-semibold uppercase tracking-widest ${eyebrowColor}`}
          >
            {eyebrow}
          </Text>
        </View>
        <Text className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
          {title}
        </Text>
        {subtitle ? (
          <Text className="text-sm sm:text-base text-slate-400 mt-1.5 leading-6 max-w-2xl">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {rightSlot ? <View className="shrink-0">{rightSlot}</View> : null}
    </View>
  );
}
