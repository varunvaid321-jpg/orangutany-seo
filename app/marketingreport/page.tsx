import type { Metadata } from "next";
import { readFileSync, existsSync } from "fs";
import path from "path";

export const metadata: Metadata = {
  title: "Marketing Report — Orangutany",
  robots: { index: false, follow: false },
};

interface PlatformStats {
  total_posts: number;
  today: number;
  this_week: number;
  impressions: number;
  clicks: number;
  saves: number;
  upvotes: number;
  comments: number;
  top_posts: Array<{
    title: string;
    url: string;
    upvotes: number;
    impressions: number;
    comments: number;
  }>;
  recent_posts: Array<{
    species: string;
    content_type: string;
    url: string;
    posted_at: string;
    has_link: boolean;
  }>;
}

interface PinterestStats extends PlatformStats {
  pins_uploaded: number;
  pins_total: number;
  upload_pct: number;
}

interface QuoraStats extends PlatformStats {
  questions_found: number;
  questions_answered: number;
  questions_remaining: number;
}

interface ReportData {
  generated_at: string;
  summary: {
    total_posts: number;
    total_impressions: number;
    total_engagement: number;
    platforms_active: number;
  };
  pinterest: PinterestStats;
  quora: QuoraStats;
  facebook: PlatformStats;
  tiktok: PlatformStats;
  instagram: PlatformStats;
  activity_by_day: Array<{ day: string; [platform: string]: string | number }>;
}

function loadReport(): ReportData | null {
  const p = path.join(process.cwd(), "public", "marketing", "report-data.json");
  if (!existsSync(p)) return null;
  try {
    return JSON.parse(readFileSync(p, "utf-8"));
  } catch {
    return null;
  }
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string | number;
  sub?: string;
}) {
  return (
    <div className="rounded-xl border border-[#3a5a3a]/30 bg-[#1a2e1a] p-5">
      <div className="text-sm text-[#c4b49a]">{label}</div>
      <div className="mt-1 text-3xl font-bold text-[#f0e4cc] font-[family-name:var(--font-sora)]">
        {value}
      </div>
      {sub && <div className="mt-1 text-xs text-[#c4b49a]/60">{sub}</div>}
    </div>
  );
}

function ProgressBar({ pct, label }: { pct: number; label: string }) {
  return (
    <div className="mt-2">
      <div className="flex justify-between text-sm text-[#c4b49a] mb-1">
        <span>{label}</span>
        <span>{pct}%</span>
      </div>
      <div className="h-3 bg-[#1a2e1a] rounded-full overflow-hidden border border-[#3a5a3a]/30">
        <div
          className="h-full rounded-full transition-all"
          style={{
            width: `${pct}%`,
            background: pct < 30 ? "#c8956c" : pct < 70 ? "#c8956c" : "#3a5a3a",
          }}
        />
      </div>
    </div>
  );
}

function PlatformSection({
  name,
  icon,
  stats,
  children,
}: {
  name: string;
  icon: string;
  stats: PlatformStats;
  children?: React.ReactNode;
}) {
  if (stats.total_posts === 0 && !children) {
    return (
      <div className="rounded-xl border border-[#3a5a3a]/20 bg-[#162016] p-6">
        <h3 className="text-xl font-bold text-[#c4b49a] font-[family-name:var(--font-sora)]">
          {icon} {name}
        </h3>
        <p className="mt-2 text-[#c4b49a]/50 text-sm">Not started yet</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#3a5a3a]/30 bg-[#162016] p-6">
      <h3 className="text-xl font-bold text-[#f0e4cc] font-[family-name:var(--font-sora)] mb-4">
        {icon} {name}
      </h3>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <StatCard label="Total Posts" value={stats.total_posts} sub={`${stats.today} today, ${stats.this_week} this week`} />
        <StatCard label="Impressions" value={stats.impressions.toLocaleString()} />
        <StatCard label="Upvotes" value={stats.upvotes} />
        <StatCard label="Comments" value={stats.comments} />
      </div>

      {children}

      {stats.recent_posts.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-[#c4b49a] mb-2">Recent Activity</h4>
          <div className="space-y-1">
            {stats.recent_posts.map((post, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-[#c4b49a]/70">
                <span className="text-[#c4b49a]/40">
                  {new Date(post.posted_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
                <span className="text-[#c8956c]">{post.content_type}</span>
                <span>{post.species || "general"}</span>
                {post.url && (
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#3a5a3a] hover:text-[#c8956c] ml-auto"
                  >
                    view
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {stats.top_posts.length > 0 && (
        <div className="mt-4">
          <h4 className="text-sm font-semibold text-[#c4b49a] mb-2">Top Performing</h4>
          <div className="space-y-2">
            {stats.top_posts.map((post, i) => (
              <div key={i} className="flex items-center gap-3 text-sm">
                <span className="text-[#c8956c] font-bold">#{i + 1}</span>
                <span className="text-[#f0e4cc] truncate flex-1">{post.title}</span>
                <span className="text-[#c4b49a]/60 text-xs whitespace-nowrap">
                  {post.upvotes > 0 && `${post.upvotes} upvotes `}
                  {post.impressions > 0 && `${post.impressions.toLocaleString()} views`}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function MarketingReportPage() {
  const report = loadReport();

  if (!report) {
    return (
      <main className="min-h-screen bg-[#0e1a0e] text-[#f0e4cc] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold font-[family-name:var(--font-sora)]">
            No Report Data
          </h1>
          <p className="mt-2 text-[#c4b49a]">
            Run: npx tsx scripts/marketing/generate-report-data.ts
          </p>
        </div>
      </main>
    );
  }

  const engagementRate =
    report.summary.total_impressions > 0
      ? ((report.summary.total_engagement / report.summary.total_impressions) * 100).toFixed(1)
      : "0";

  return (
    <main className="min-h-screen bg-[#0e1a0e] text-[#f0e4cc]">
      <div className="max-w-5xl mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold font-[family-name:var(--font-sora)] text-[#f0e4cc]">
            Marketing Report
          </h1>
          <p className="mt-1 text-sm text-[#c4b49a]/60">
            Last updated:{" "}
            {new Date(report.generated_at).toLocaleDateString("en-US", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          <StatCard
            label="Total Posts"
            value={report.summary.total_posts}
            sub={`${report.summary.platforms_active} platforms`}
          />
          <StatCard
            label="Total Impressions"
            value={report.summary.total_impressions.toLocaleString()}
          />
          <StatCard
            label="Total Engagement"
            value={report.summary.total_engagement.toLocaleString()}
            sub="upvotes + comments + saves + clicks"
          />
          <StatCard
            label="Engagement Rate"
            value={`${engagementRate}%`}
            sub="engagement / impressions"
          />
        </div>

        {/* Activity Timeline */}
        {report.activity_by_day.length > 0 && (
          <div className="rounded-xl border border-[#3a5a3a]/30 bg-[#162016] p-6 mb-8">
            <h3 className="text-lg font-bold text-[#f0e4cc] font-[family-name:var(--font-sora)] mb-3">
              Daily Activity
            </h3>
            <div className="space-y-1">
              {report.activity_by_day.map((day) => {
                const total = Object.entries(day)
                  .filter(([k]) => k !== "day")
                  .reduce((n, [, v]) => n + (typeof v === "number" ? v : 0), 0);
                return (
                  <div key={day.day} className="flex items-center gap-3 text-sm">
                    <span className="text-[#c4b49a]/60 w-24 text-xs">{day.day}</span>
                    <div className="flex gap-1 flex-1">
                      {Object.entries(day)
                        .filter(([k]) => k !== "day")
                        .map(([platform, count]) => {
                          const color =
                            platform === "pinterest"
                              ? "#c8956c"
                              : platform === "quora"
                                ? "#b92b27"
                                : platform === "facebook"
                                  ? "#1877f2"
                                  : "#3a5a3a";
                          const width = Math.max(
                            ((typeof count === "number" ? count : 0) / Math.max(total, 1)) * 200,
                            8
                          );
                          return (
                            <div
                              key={platform}
                              className="h-5 rounded-sm flex items-center justify-center text-[10px] text-white font-bold"
                              style={{ backgroundColor: color, width: `${width}px` }}
                              title={`${platform}: ${count}`}
                            >
                              {typeof count === "number" && count > 0 ? count : ""}
                            </div>
                          );
                        })}
                    </div>
                    <span className="text-[#c4b49a]/40 text-xs w-8 text-right">{total}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-4 mt-3 text-[10px] text-[#c4b49a]/50">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-sm bg-[#c8956c]" /> Pinterest
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-sm bg-[#b92b27]" /> Quora
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-sm bg-[#1877f2]" /> Facebook
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-sm bg-[#3a5a3a]" /> Other
              </span>
            </div>
          </div>
        )}

        {/* Platform Sections */}
        <div className="space-y-6">
          <PlatformSection name="Pinterest" icon="📌" stats={report.pinterest}>
            <ProgressBar
              pct={report.pinterest.upload_pct}
              label={`${report.pinterest.pins_uploaded} / ${report.pinterest.pins_total} pins uploaded`}
            />
          </PlatformSection>

          <PlatformSection name="Quora" icon="❓" stats={report.quora}>
            <div className="grid grid-cols-3 gap-3 mt-2">
              <StatCard label="Questions Found" value={report.quora.questions_found} />
              <StatCard label="Answered" value={report.quora.questions_answered} />
              <StatCard label="Remaining" value={report.quora.questions_remaining} />
            </div>
          </PlatformSection>

          <PlatformSection name="Facebook" icon="📘" stats={report.facebook} />
          <PlatformSection name="TikTok" icon="🎵" stats={report.tiktok} />
          <PlatformSection name="Instagram" icon="📸" stats={report.instagram} />
        </div>

        {/* Strategy Notes */}
        <div className="rounded-xl border border-[#3a5a3a]/20 bg-[#162016] p-6 mt-8">
          <h3 className="text-lg font-bold text-[#f0e4cc] font-[family-name:var(--font-sora)] mb-3">
            Strategy
          </h3>
          <div className="space-y-3 text-sm text-[#c4b49a]">
            <div>
              <span className="text-[#c8956c] font-semibold">Phase 1 (current):</span>{" "}
              Build credibility. Post helpful mushroom ID answers on Quora signed "- Varun". Upload pins to Pinterest with guide links. No self-promotion yet.
            </div>
            <div>
              <span className="text-[#c8956c] font-semibold">Phase 2 (week 3+):</span>{" "}
              Naturally mention Orangutany in answers. Create Facebook Page and start posting species spotlights. Launch on Product Hunt.
            </div>
            <div>
              <span className="text-[#c8956c] font-semibold">Phase 3:</span>{" "}
              TikTok/Reels content, Instagram growth, Facebook group engagement, Google Ads ($5-10/day).
            </div>
          </div>
        </div>

        <p className="text-center text-[#c4b49a]/30 text-xs mt-8">
          Private report. Not indexed.
        </p>
      </div>
    </main>
  );
}
