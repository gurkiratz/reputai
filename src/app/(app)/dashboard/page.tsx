import type { Prisma, ReviewStatus, Sentiment } from "@prisma/client";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { VStack } from "@astryxdesign/core/VStack";
import { HStack } from "@astryxdesign/core/HStack";
import { Heading, Text } from "@astryxdesign/core/Text";
import { List, ListItem } from "@astryxdesign/core/List";
import { EmptyState } from "@astryxdesign/core/EmptyState";
import { Badge } from "@astryxdesign/core/Badge";
import { NameAvatar } from "@/components/NameAvatar";
import { StatusBadge, SentimentBadge, EscalationBadge, PriorityBadge, Stars } from "@/components/badges";
import { Button } from "@astryxdesign/core/Button";
import { timeAgo, slaLabel } from "@/lib/format";
import { FilterBar } from "./FilterBar";
import { SyncButton } from "./SyncButton";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ location?: string; status?: string; sentiment?: string; overdue?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;

  const organizationId = session!.user.organizationId;

  const locations = await prisma.location.findMany({
    where: { organizationId },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });

  const where: Prisma.ReviewWhereInput = {
    location: { organizationId },
    ...(params.location ? { locationId: params.location } : {}),
    ...(params.status ? { status: params.status as ReviewStatus } : {}),
    ...(params.sentiment ? { sentiment: params.sentiment as Sentiment } : {}),
    ...(params.overdue ? { slaDueAt: { lt: new Date() }, NOT: { status: "POSTED" } } : {}),
  };

  const reviews = await prisma.review.findMany({
    where,
    include: { location: true },
    orderBy: [{ priorityScore: "desc" }, { reviewedAt: "asc" }],
    take: 100,
  });

  const openCount = reviews.filter((r) => r.status !== "POSTED").length;
  const overdueCount = await prisma.review.count({
    where: { location: { organizationId }, status: { not: "POSTED" }, slaDueAt: { lt: new Date() } },
  });
  const isManager = session!.user.role === "MANAGER";

  return (
    <VStack gap={5} hAlign="stretch">
      <HStack justify="between" align="center" wrap="wrap" gap={3}>
        <VStack gap={0.5}>
          <Heading level={1}>Unified inbox</Heading>
          <Text type="supporting" size="sm">
            {reviews.length} review{reviews.length === 1 ? "" : "s"} shown · {openCount} open ·{" "}
            {overdueCount} overdue in total
          </Text>
        </VStack>
        <HStack gap={2}>
          {isManager && (
            <Button
              href="/api/export/flagged"
              label="Export flagged (CSV)"
              variant="secondary"
              size="sm"
            />
          )}
          <SyncButton />
        </HStack>
      </HStack>

      <FilterBar locations={locations} />

      {reviews.length === 0 ? (
        <EmptyState
          title="No reviews match these filters"
          description="Try syncing reviews, or clear the filters above."
        />
      ) : (
        <List hasDividers density="spacious">
          {reviews.map((review) => {
            const sla = slaLabel(review.slaDueAt);
            const isOpen = review.status !== "POSTED";
            const hasFlags = (isOpen && review.priorityScore >= 40) || review.escalationLevel !== "NORMAL";
            return (
              <ListItem
                key={review.id}
                href={`/reviews/${review.id}`}
                label={review.authorName}
                startContent={<NameAvatar name={review.authorName} size={40} />}
                description={
                  <VStack gap={1.5}>
                    <HStack gap={2} align="center" wrap="wrap">
                      <Stars rating={review.rating} />
                      <Text type="supporting" size="xsm">
                        {review.location.name} · {timeAgo(review.reviewedAt)}
                      </Text>
                    </HStack>
                    <Text type="body" size="sm" color="secondary" maxLines={2}>
                      {review.text}
                    </Text>
                    {hasFlags && (
                      <HStack gap={1.5} wrap="wrap">
                        {isOpen && <PriorityBadge score={review.priorityScore} />}
                        <EscalationBadge level={review.escalationLevel} />
                      </HStack>
                    )}
                  </VStack>
                }
                endContent={
                  <VStack gap={1} hAlign="end">
                    <StatusBadge status={review.status} />
                    <SentimentBadge sentiment={review.sentiment} />
                    {sla && isOpen &&
                      (sla.overdue ? (
                        <Badge variant="red" label={sla.label} />
                      ) : (
                        <Text type="supporting" size="xsm">
                          {sla.label}
                        </Text>
                      ))}
                  </VStack>
                }
              />
            );
          })}
        </List>
      )}
    </VStack>
  );
}
