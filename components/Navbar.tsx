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
    label: "Projects",
    mobileLabel: "Projects",
    icon: "code-slash-outline",
    activeIcon: "code-slash",
  },
  {
    href: "/contact",
    matchPrefix: "/contact",
    label: "Contact",
    mobileLabel: "Contact",
    icon: "mail-outline",
    activeIcon: "mail",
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
  brandName?: string;
}

export function Navbar({
  variant = "top",
  brandName = "Gabrielle Gomez",
}: NavbarProps) {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();

  if (variant === "bottom") {
    return (
      <View
        className="md:hidden bg-slate-950/95 border-t border-slate-800"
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
                    active ? "bg-emerald-500/10" : "bg-transparent"
                  }`}
                >
                  <Ionicons
                    name={active ? item.activeIcon : item.icon}
                    size={20}
                    color={active ? "#34d399" : "#94a3b8"}
                  />
                  <Text
                    numberOfLines={1}
                    className={`text-[11px] mt-1 font-medium ${
                      active ? "text-emerald-400" : "text-slate-400"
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
      className={`bg-slate-950/95 border-b border-slate-800/90 z-40 ${
        Platform.OS === "web" ? "sticky top-0" : ""
      }`}
      style={{ paddingTop: Platform.OS === "web" ? 0 : insets.top }}
    >
      <Container>
        <View className="h-16 flex-row items-center justify-between gap-4">
          <Link href="/" asChild>
            <Pressable
              accessibilityRole="link"
              className="flex-row items-center gap-3 active:opacity-80"
            >
              <View className="h-9 w-9 rounded-xl bg-emerald-500/15 border border-emerald-500/40 items-center justify-center">
                <Text className="text-emerald-400 font-extrabold text-sm tracking-tight">
                  GG
                </Text>
              </View>
              <View>
                <Text className="text-slate-100 font-bold text-sm sm:text-base tracking-tight">
                  {brandName}
                </Text>
                <Text className="text-[11px] text-slate-400">
                  BSCS • Developer • Reservist
                </Text>
              </View>
            </Pressable>
          </Link>

          {/* Desktop / Tablet horizontal navigation */}
          <View className="hidden md:flex flex-row items-center gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.matchPrefix);
              return (
                <Link key={item.matchPrefix} href={item.href} asChild>
                  <Pressable
                    accessibilityRole="link"
                    accessibilityState={{ selected: active }}
                    className={`px-3.5 py-2 rounded-lg border transition-colors ${
                      active
                        ? "bg-emerald-500/15 border-emerald-500/40"
                        : "bg-transparent border-transparent hover:bg-slate-900 hover:border-slate-800"
                    }`}
                  >
                    <Text
                      className={`text-sm font-medium ${
                        active ? "text-emerald-400" : "text-slate-300"
                      }`}
                    >
                      {item.label}
                    </Text>
                  </Pressable>
                </Link>
              );
            })}
          </View>

          {/* Compact mobile badge on the right */}
          <View className="flex md:hidden flex-row items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900 border border-slate-800">
            <View className="h-2 w-2 rounded-full bg-emerald-400" />
            <Text className="text-[11px] font-medium text-slate-300">
              Caloocan, PH
            </Text>
          </View>
        </View>
      </Container>
    </View>
  );
}

export default Navbar;
