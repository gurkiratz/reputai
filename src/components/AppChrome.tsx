"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { AppShell } from "@astryxdesign/core/AppShell";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { NavIcon } from "@astryxdesign/core/NavIcon";
import { SideNav, SideNavItem, SideNavSection } from "@astryxdesign/core/SideNav";
import { HStack } from "@astryxdesign/core/HStack";
import { VStack } from "@astryxdesign/core/VStack";
import { NameAvatar } from "@/components/NameAvatar";
import { Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Icon } from "@astryxdesign/core/Icon";
import { Badge } from "@astryxdesign/core/Badge";
import { Inbox, BarChart3, Megaphone, FileText, MapPin, Stethoscope, Link2, Bell, ScrollText } from "lucide-react";
import { signOutAction } from "@/app/(app)/actions";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Inbox", icon: Inbox },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/reports", label: "Insights", icon: BarChart3 },
];

const SETTINGS_ITEMS = [
  { href: "/settings/brand-voice", label: "Brand voice", icon: Megaphone },
  { href: "/settings/templates", label: "Templates", icon: FileText },
  { href: "/settings/locations", label: "Locations", icon: MapPin },
  { href: "/settings/google", label: "Google", icon: Link2 },
  { href: "/settings/audit", label: "Audit log", icon: ScrollText, managerOnly: true },
];

export function AppChrome({
  userName,
  userRole,
  unreadAlerts,
  children,
}: {
  userName: string;
  userRole: string;
  unreadAlerts: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <AppShell
      contentPadding={6}
      topNav={
        <TopNav
          label="Main navigation"
          heading={
            <TopNavHeading
              heading="ReputAI"
              headingHref="/dashboard"
              className="**:font-display"
              logo={<NavIcon icon={<Icon icon={Stethoscope} size="sm" />} />}
            />
          }
          endContent={
            <HStack gap={3} align="center">
              <HStack gap={2} align="center">
                <NameAvatar name={userName} size={32} />
                <VStack gap={0}>
                  <Text type="body" size="sm" weight="semibold">
                    {userName}
                  </Text>
                  <Text type="supporting" size="xsm">
                    {userRole === "MANAGER" ? "Manager" : "Agent"}
                  </Text>
                </VStack>
              </HStack>
              <form action={signOutAction}>
                <Button type="submit" label="Sign out" variant="ghost" size="sm" />
              </form>
            </HStack>
          }
        />
      }
      sideNav={
        <SideNav>
          <SideNavSection title="Overview" isHeaderHidden>
            {NAV_ITEMS.map((item) => (
              <SideNavItem
                key={item.href}
                as={NextLink}
                href={item.href}
                label={item.label}
                icon={item.icon}
                isSelected={pathname === item.href}
                endContent={
                  item.href === "/alerts" && unreadAlerts > 0 ? (
                    <Badge variant="error" label={String(unreadAlerts)} />
                  ) : undefined
                }
              />
            ))}
          </SideNavSection>
          <SideNavSection title="Settings">
            {SETTINGS_ITEMS.filter((item) => !item.managerOnly || userRole === "MANAGER").map((item) => (
              <SideNavItem
                key={item.href}
                as={NextLink}
                href={item.href}
                label={item.label}
                icon={item.icon}
                isSelected={pathname === item.href}
              />
            ))}
          </SideNavSection>
        </SideNav>
      }
    >
      {children}
    </AppShell>
  );
}
