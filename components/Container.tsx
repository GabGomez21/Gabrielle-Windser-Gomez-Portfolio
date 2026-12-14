import type { ReactNode } from "react";
import { View } from "react-native";

export interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = "" }: ContainerProps) {
  return (
    <View className={`w-full max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </View>
  );
}
