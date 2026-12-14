import * as Linking from "expo-linking";
import { Link, type ExternalPathString } from "expo-router";
import type { ReactNode } from "react";
import { Platform, Pressable } from "react-native";

export interface ExternalLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  accessibilityLabel?: string;
}

/**
 * Cross-platform external link primitive:
 * - On Web: renders a semantic Expo Router `<Link>` anchor tag with `target="_blank"`
 *   and `rel="noopener noreferrer"` (for HTTP/HTTPS URLs).
 * - On iOS & Android: opens the native browser or mail client via `expo-linking`.
 */
export function ExternalLink({
  href,
  children,
  className = "",
  accessibilityLabel,
}: ExternalLinkProps) {
  const isMailto = href.startsWith("mailto:");

  if (Platform.OS === "web") {
    return (
      <Link
        href={href as ExternalPathString}
        target={isMailto ? undefined : "_blank"}
        rel={isMailto ? undefined : "noopener noreferrer"}
        asChild
      >
        <Pressable
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel}
          className={className}
        >
          {children}
        </Pressable>
      </Link>
    );
  }

  const handleNativePress = (): void => {
    void Linking.openURL(href);
  };

  return (
    <Pressable
      onPress={handleNativePress}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      className={className}
    >
      {children}
    </Pressable>
  );
}
