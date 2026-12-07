"use client";

import { Avatar, type AvatarSize } from "@astryxdesign/core/Avatar";

/**
 * Google-style letter avatar: a solid colour picked deterministically from the
 * person's name, with their initial in white. The same reviewer always gets the
 * same colour, on every page and every reload, so the inbox is scannable by colour.
 *
 * Red / orange / yellow are left out on purpose: in a review inbox those read as
 * "negative" or "warning", and an avatar should never look like a status.
 *
 * `*:*:` targets the initials layer (wrapper > clip > initials). Classes are written
 * out in full, not built from a string, so Tailwind can see them.
 */
const PALETTE = [
  "*:*:bg-blue-vivid",
  "*:*:bg-teal-vivid",
  "*:*:bg-green-vivid",
  "*:*:bg-purple-vivid",
  "*:*:bg-pink-vivid",
  "*:*:bg-cyan-vivid",
] as const;

function hash(input: string): number {
  // FNV-1a — tiny, stable, good spread on short strings like names.
  let h = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

export function avatarColorClass(name: string): string {
  return PALETTE[hash(name.trim().toLowerCase()) % PALETTE.length];
}

export function NameAvatar({ name, size = "small" }: { name: string; size?: AvatarSize }) {
  const display = name.trim() || "Anonymous";
  return (
    <Avatar
      name={display}
      size={size}
      className={`${avatarColorClass(display)} *:*:text-on-dark *:*:font-bold`}
    />
  );
}
