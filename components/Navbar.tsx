import { Ionicons } from "@expo/vector-icons";
import { Link, usePathname, type Href } from "expo-router";
import type { ComponentProps } from "react";
import { Platform, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Container } from "./Container";

type IoniconName = ComponentProps<typeof Ionicons>["name"];

interface NavItem {
  href: Href;
  matchPrefix: string;
  label: string;
  mobileLabel: string;
  icon: IoniconName;
  activeIcon: IoniconName;
  isPrimaryCta?: boolean;
}

const NAV_ITEMS: readonly NavItem[] = [
  {
    href: "/",
    matchPrefix: "/",
    label: "Home",
    mobileLabel: "Home",
    icon: "home-outline",
    activeIcon: "home",
  },
  {
    href: "/about",
    matchPrefix: "/about",
    label: "About & Credentials",
    mobileLabel: "About",
    icon: "shield-checkmark-outline",
    activeIcon: "shield-checkmark",
  },
  {
    href: "/projects",
    matchPrefix: "/projects",
    label: "Portfolio",
    mobileLabel: "Portfolio",
    icon: "grid-outline",
    activeIcon: "grid",
  },
  {
    href: "/contact",
    matchPrefix: "/contact",
    label: "Contact",
    mobileLabel: "Contact",
    icon: "mail-outline",
    activeIcon: "mail",
    isPrimaryCta: true,
  },
];

function isRouteActive(pathname: string, matchPrefix: string): boolean {
  if (matchPrefix === "/") {
    return pathname === "/" || pathname === "/index";
  }
  return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
}

export interface NavbarProps {
  variant?: "top" | "bottom";
  brandMark?: string;
  brandName?: string;
}

export function Navbar({
  variant = "top",
  brandMark = "G",
  brandName = "Gabby",
}: NavbarProps) {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  if (variant === "bottom") {
    return (
      <View
        className="md:hidden bg-light-surface border-t border-light-surface-container"
        style={{ paddingBottom: Math.max(insets.bottom, 8) }}
      >
        <View className="flex-row items-center justify-around pt-2 px-2">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(pathname, item.matchPrefix);
            return (
              <Link key={item.matchPrefix} href={item.href} asChild>
                <Pressable
                  accessibilityRole="tab"
                  accessibilityState={{ selected: active }}
                  className={`flex-1 items-center justify-center py-1.5 rounded-xl mx-0.5 ${
                    active ? "bg-light-surface-container-low" : "bg-transparent"
                  }`}
                >
                  <Ionicons
                    name={active ? item.activeIcon : item.icon}
                    size={20}
                    color={active ? "#7800CE" : "#4D4354"}
                  />
                  <Text
                    numberOfLines={1}
                    className={`text-[11px] mt-1 font-semibold ${
                      active
                        ? "text-light-primary"
                        : "text-light-on-surface-variant"
                    }`}
                  >
                    {item.mobileLabel}
                  </Text>
                </Pressable>
              </Link>
            );
          })}
        </View>
      </View>
    );
  }

  return (
    <View
      className={`bg-light-surface/95 border-b border-light-surface-container z-40 ${
        Platform.OS === "web" ? "sticky top-0" : ""
      }`}
      style={{ paddingTop: Platform.OS === "web" ? 0 : insets.top }}
    >
      <Container>
        <View className="h-[72px] flex-row items-center justify-between gap-4">
          {/* Brand Logo: Purple Circle "G" + Gabby */}
          <Link href="/" asChild>
            <Pressable
              accessibilityRole="link"
              className="flex-row items-center gap-2.5 active:opacity-80"
            >
              <View className="w-10 h-10 rounded-full bg-light-primary items-center justify-center shadow-sm">
                <Text className="text-light-on-primary font-extrabold text-lg">
                  {brandMark}
                </Text>
              </View>
              <Text className="text-light-on-surface font-bold text-xl tracking-tight">
                {brandName}
              </Text>
            </Pressable>
          </Link>

          {/* Desktop / Tablet horizontal navigation */}
          <View className="hidden md:flex flex-row items-center gap-3">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.matchPrefix);

              if (item.isPrimaryCta) {
                return (
                  <Link key={item.matchPrefix} href={item.href} asChild>
                    <Pressable
                      accessibilityRole="link"
                      accessibilityState={{ selected: active }}
                      className={`px-5 py-2.5 rounded-lg shadow-sm transition-colors ${
                        active
                          ? "bg-light-primary-container"
                          : "bg-light-primary hover:bg-light-primary-container"
                      }`}
                    >
                      <Text className="text-sm font-semibold text-light-on-primary">
                        {item.label}
                      </Text>
                    </Pressable>
                  </Link>
                );
              }

              return (
                <Link key={item.matchPrefix} href={item.href} asChild>
                  <Pressable
                    accessibilityRole="link"
                    accessibilityState={{ selected: active }}
                    className={`px-4 py-2 rounded-lg transition-colors ${
                      active
                        ? "bg-light-primary"
                        : "bg-transparent hover:bg-light-surface-container-low"
                    }`}
                  >
                    <Text
                      className={`text-sm font-semibold ${
                        active
                          ? "text-light-on-primary"
                          : "text-light-on-surface-variant hover:text-light-primary"
                      }`}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                </Link>
              );
            })}
          </View>

          {/* Mobile right-side quick CTA */}
          <Link href="/contact" asChild>
            <Pressable
              accessibilityRole="link"
              className="flex md:hidden flex-row items-center gap-1.5 px-3.5 py-2 rounded-lg bg-light-primary active:opacity-90"
            >
              <Text className="text-xs font-semibold text-light-on-primary">
                Say Hello!
              </Text>
            </Pressable>
          </Link>
        </View>
      </Container>
    </View>
  );
}

export default Navbar;
