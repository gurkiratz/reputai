"use client";

import { Theme } from "@astryxdesign/core";
import { reputaiTheme } from "@/theme/reputai";

export function AppTheme({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={reputaiTheme} mode="light">
      {children}
    </Theme>
  );
}
