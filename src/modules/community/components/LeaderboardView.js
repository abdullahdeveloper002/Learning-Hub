import { getTranslations } from "next-intl/server";
import { authHref } from "@/modules/account/lib/return-path";
import { CHALLENGE_POINTS, LESSON_POINTS } from "@/modules/community/server/points";
import ContinueLink from "@/modules/learn/components/ContinueLink";
import Badge from "@/shared/components/ui/badge";
import { ButtonLink } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Container, PageHeader } from "@/shared/components/ui/layout";

const ROW = "flex items-center gap-4 px-6 py-3 text-sm max-sm:px-4";

// This week's top learners. `board` is { top, you } (see community/server/points.js),
// or null for a guest: the list shows names, so it is for people who are logged in.
export default async function LeaderboardView({ board }) {
  const t = await getTranslations("leaderboard");
  const account = await getTranslations("account");

  return (
    <>
      <PageHeader title={t("title")} />
      <Container className="flex flex-col gap-4 pb-6 pt-2">
        <p className="max-w-2xl text-sm text-fg-muted">{t("intro", { lesson: LESSON_POINTS, challenge: CHALLENGE_POINTS })}</p>

        {!board ? (
          <Card>
            <div className="flex flex-col items-center gap-4 px-6 py-8 text-center text-sm text-fg-muted">
              <p>{t("login")}</p>
              <ButtonLink href={authHref("/login", "/dashboard/leaderboard")} variant="primary" size="sm">
                {account("login")}
              </ButtonLink>
            </div>
          </Card>
        ) : (
          <>
            {board.top.length > 0 && (
              <Card>
                <ol className="divide-y divide-border">
                  {board.top.map((row) => (
                    <li key={row.place} aria-current={row.you ? "true" : undefined} className={`${ROW} ${row.you ? "bg-brand-soft" : ""}`}>
                      <span className={`w-6 shrink-0 text-center font-semibold tabular-nums ${row.you ? "text-brand-fg" : "text-fg-subtle"}`}>{row.place}</span>
                      <span dir="auto" className="min-w-0 truncate font-medium text-foreground">
                        {row.name}
                      </span>
                      {row.you && <Badge tone="brand">{t("you")}</Badge>}
                      <span className="ms-auto shrink-0 tabular-nums text-fg-muted">{t("points", { count: row.points })}</span>
                    </li>
                  ))}
                </ol>
              </Card>
            )}

            {/* Further down than the list shows: say where. */}
            {board.you.place && !board.top.some((row) => row.you) && (
              <p role="status" className="text-sm font-medium text-foreground">
                {t("yourPlace", { place: board.you.place })} · {t("points", { count: board.you.points })}
              </p>
            )}

            {!board.you.place && (
              <Card>
                <div className="flex flex-col items-center gap-4 px-6 py-8 text-center text-sm text-fg-muted">
                  <p>{board.top.length > 0 ? t("join") : t("empty")}</p>
                  <ContinueLink size="sm" />
                </div>
              </Card>
            )}
          </>
        )}
      </Container>
    </>
  );
}
