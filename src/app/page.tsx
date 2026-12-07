"use client";

import NextLink from "next/link";
import { AppShell } from "@astryxdesign/core/AppShell";
import { TopNav, TopNavHeading } from "@astryxdesign/core/TopNav";
import { NavIcon } from "@astryxdesign/core/NavIcon";
import { Icon } from "@astryxdesign/core/Icon";
import { VStack } from "@astryxdesign/core/VStack";
import { Grid } from "@astryxdesign/core/Grid";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Heading, Text } from "@astryxdesign/core/Text";
import { Button } from "@astryxdesign/core/Button";
import { Section } from "@astryxdesign/core/Section";
import { HStack } from "@astryxdesign/core/HStack";
import { List, ListItem } from "@astryxdesign/core/List";
import {
  Stethoscope,
  ShieldCheck,
  UserCheck,
  Lock,
  CheckCircle2,
  Inbox,
  PenLine,
  ShieldAlert,
  ListOrdered,
  BadgeCheck,
  BarChart3,
  BellRing,
  FileDown,
  ScrollText,
} from "lucide-react";

const STEPS = [
  { n: "1", title: "Sync", body: "ReputAI pulls new Google reviews for every location every 15 minutes." },
  { n: "2", title: "Triage", body: "AI sets sentiment, topics and escalation. Urgent reviews go to the top with a reply due time." },
  { n: "3", title: "Draft and check", body: "AI drafts an on-brand reply. Safety rules check it and the draft is revised up to two times." },
  { n: "4", title: "Approve and post", body: "A manager approves the reply. ReputAI posts it to Google and records it in the audit log." },
];

const TRUST = [
  {
    title: "No health details, ever",
    body: "Replies never mention a patient's treatment or health details. The rule check blocks them.",
  },
  {
    title: "A person signs off",
    body: "Nothing is posted without a manager's approval. Every override has a reason in the audit log.",
  },
  {
    title: "Your data stays yours",
    body: "Google tokens are encrypted. Each dental group sees only its own data.",
  },
  {
    title: "Nothing slips through",
    body: "Overdue reviews create an in-app alert and an email, so no review is forgotten.",
  },
];

const FEATURES = [
  {
    icon: Inbox,
    title: "Unified review inbox",
    body: "Every Google review from every clinic location, in one place, filterable by location, status, and sentiment.",
  },
  {
    icon: PenLine,
    title: "On-brand AI drafts",
    body: "Draft replies generated from your brand voice profile, ready for an agent to review in seconds instead of minutes.",
  },
  {
    icon: ShieldAlert,
    title: "Dental-privacy compliance checker",
    body: "A rules layer blocks any reply that references a patient's treatment, diagnosis, or health details — before a manager ever sees it.",
  },
  {
    icon: ListOrdered,
    title: "Smart escalation & priority",
    body: "Reviews are ranked by real urgency, not star rating — a five-star review that reveals a privacy breach can outrank a routine two-star complaint.",
  },
  {
    icon: BadgeCheck,
    title: "Human-in-the-loop approval",
    body: "Agents draft, managers approve. Nothing reaches Google without a person signing off.",
  },
  {
    icon: BarChart3,
    title: "Insights that drive action",
    body: "Response time, on-time replies, sentiment trend and repeated complaints by location — so a clinic can fix the problem, not just answer the review.",
  },
  {
    icon: BellRing,
    title: "SLA alerts",
    body: "A check every 15 minutes finds reviews past their reply due time and alerts the managers in the app and by email.",
  },
  {
    icon: FileDown,
    title: "Flagged review export",
    body: "Export flagged reviews as CSV to hand them to your privacy officer, legal team or clinic lead.",
  },
  {
    icon: ScrollText,
    title: "Audit log",
    body: "Google connections, approvals, overrides, posts and sync errors are all recorded.",
  },
];

const PROOF = [
  { icon: ShieldCheck, label: "Dental-privacy check on every reply" },
  { icon: UserCheck, label: "Manager approval before anything posts" },
  { icon: Lock, label: "Encrypted Google connection" },
];

export default function Home() {
  return (
    <AppShell
      height="auto"
      contentPadding={0}
      topNav={
        <TopNav
          label="Marketing navigation"
          heading={
            <TopNavHeading
              heading="ReputAI"
              className="**:font-display"
              logo={<NavIcon icon={<Icon icon={Stethoscope} size="sm" />} />}
            />
          }
          endContent={
            <Button as={NextLink} href="/login" label="Sign in" variant="primary" size="sm" />
          }
        />
      }
    >
      <VStack gap={0} hAlign="stretch">
        {/* Hero — soft clinical-blue band so the page opens calm, not stark. */}
        <Section variant="transparent" padding={10} className="bg-accent-muted">
          <Center axis="horizontal">
            <VStack gap={5} hAlign="center" maxWidth={720} paddingBlock={8}>
              <Text type="label" color="accent">
                Built for multi-location dental groups
              </Text>
              <Heading level={1} type="display-2" justify="center" textWrap="balance" className="font-display">
                Every review answered&nbsp;— safely, <span className="whitespace-nowrap">on-brand,</span> and on&nbsp;time.
              </Heading>
              <Text type="large" color="secondary" justify="center" textWrap="pretty">
                ReputAI pulls in your Google reviews, drafts on-brand replies, blocks anything that
                breaks dental-privacy rules, and keeps a manager in the loop — for every location.
              </Text>
              <HStack gap={3} wrap="wrap" justify="center">
                <Button as={NextLink} href="/login" label="Sign in to the demo" variant="primary" size="lg" />
                <Button href="#how-it-works" label="See the workflow" variant="secondary" size="lg" />
              </HStack>
              <HStack gap={5} wrap="wrap" justify="center" paddingBlock={2}>
                {PROOF.map((p) => (
                  <HStack key={p.label} gap={1.5} align="center">
                    <Icon icon={p.icon} size="sm" color="success" />
                    <Text type="supporting" size="sm">
                      {p.label}
                    </Text>
                  </HStack>
                ))}
              </HStack>
            </VStack>
          </Center>
        </Section>

        <Section variant="transparent" padding={10} id="how-it-works">
          <VStack gap={6} hAlign="stretch">
            <VStack gap={1} hAlign="center">
              <Text type="label" color="accent">
                How it works
              </Text>
              <Heading level={2} justify="center">
                From new review to posted reply in four steps
              </Heading>
            </VStack>
            <Grid columns={{ minWidth: 220, max: 4 }} gap={4}>
              {STEPS.map((s) => (
                <Card key={s.n}>
                  <VStack gap={2}>
                    <Text type="label" color="accent">
                      Step {s.n}
                    </Text>
                    <Text type="body" weight="bold">
                      {s.title}
                    </Text>
                    <Text type="body" size="sm" color="secondary">
                      {s.body}
                    </Text>
                  </VStack>
                </Card>
              ))}
            </Grid>
          </VStack>
        </Section>

        <Section variant="muted" padding={10}>
          <VStack gap={6} hAlign="stretch">
            <VStack gap={1} hAlign="center">
              <Text type="label" color="accent">
                Features
              </Text>
              <Heading level={2} justify="center">
                Everything a front desk needs to stay on top of reviews
              </Heading>
            </VStack>
            <Grid columns={{ minWidth: 280, max: 3 }} gap={4}>
              {FEATURES.map((f) => (
                <Card key={f.title}>
                  <VStack gap={3}>
                    <NavIcon icon={<Icon icon={f.icon} size="sm" />} />
                    <VStack gap={1}>
                      <Text type="body" weight="bold">
                        {f.title}
                      </Text>
                      <Text type="body" size="sm" color="secondary">
                        {f.body}
                      </Text>
                    </VStack>
                  </VStack>
                </Card>
              ))}
            </Grid>
          </VStack>
        </Section>

        <Section variant="transparent" padding={10}>
          <Center axis="horizontal">
            <VStack gap={2} hAlign="center" maxWidth={600}>
              <Text type="label" color="accent">
                Who it&apos;s for
              </Text>
              <Heading level={2} justify="center">
                Dental groups where every reply counts
              </Heading>
              <Text type="body" color="secondary" justify="center" textWrap="pretty">
                Dental service organizations running several clinics under one brand, where reply
                quality and rating directly affect new patient bookings — and where a public reply
                must never discuss a patient&apos;s treatment or health details.
              </Text>
            </VStack>
          </Center>
        </Section>

        <Section variant="muted" padding={10}>
          <Center axis="horizontal">
            <VStack gap={4} hAlign="stretch" maxWidth={720}>
              <VStack gap={1} hAlign="center">
                <Text type="label" color="accent">
                  Safe by design
                </Text>
                <Heading level={2} justify="center">
                  Guardrails you don&apos;t have to remember
                </Heading>
              </VStack>
              <List hasDividers density="spacious">
                {TRUST.map((t) => (
                  <ListItem
                    key={t.title}
                    label={t.title}
                    description={
                      <Text type="body" size="sm" color="secondary">
                        {t.body}
                      </Text>
                    }
                    startContent={<Icon icon={CheckCircle2} color="success" />}
                  />
                ))}
              </List>
            </VStack>
          </Center>
        </Section>

        <Section variant="transparent" padding={10} className="bg-accent-muted">
          <Center axis="horizontal">
            <VStack gap={4} hAlign="center" maxWidth={560}>
              <Heading level={2} justify="center" className="font-display">
                See it with real demo data
              </Heading>
              <Text type="body" color="secondary" justify="center">
                Sign in as a manager or an agent at Bright Smile Dental Group.
              </Text>
              <Button as={NextLink} href="/login" label="Try the demo" variant="primary" size="lg" />
            </VStack>
          </Center>
        </Section>

        <Center axis="horizontal">
          <VStack paddingBlock={5}>
            <Text type="supporting" size="xsm">
              ReputAI · Group 5 · CPAN 324. Demo data: Bright Smile Dental Group.
            </Text>
          </VStack>
        </Center>
      </VStack>
    </AppShell>
  );
}
