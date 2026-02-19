"use client";

import { useEffect, useState } from "react";
import {
  FunnelChart,
  Funnel,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  BarChart,
  Bar,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import type { Paper } from "@/types/paper";

const STAGE_ORDER: Paper["readingStage"][] = [
  "Abstract Read",
  "Introduction Done",
  "Methodology Done",
  "Results Analyzed",
  "Fully Read",
  "Notes Completed",
];

const IMPACT_COLORS: Record<Paper["impactScore"], string> = {
  "High Impact": "#22c55e",
  "Medium Impact": "#eab308",
  "Low Impact": "#ef4444",
  Unknown: "#94a3b8",
};

const STAGE_COLORS = [
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#06b6d4",
];

export default function AnalyticsDashboard() {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/papers")
      .then((res) => res.json())
      .then((data) => {
        setPapers(data);
        setLoading(false);
      });
  }, []);

  const funnelData = STAGE_ORDER.map((stage) => ({
    name: stage,
    value: papers.filter((p) => p.readingStage === stage).length,
  })).filter((d) => d.value > 0);

  const scatterByImpact = (["High Impact", "Medium Impact", "Low Impact", "Unknown"] as const).map(
    (impact) => ({
      name: impact,
      data: papers
        .filter((p) => p.impactScore === impact)
        .map((p, i) => ({
          x: p.citationCount,
          y: i,
          citationCount: p.citationCount,
          title: p.title,
        })),
      fill: IMPACT_COLORS[impact],
    })
  );

  const domains = Array.from(
    new Set(papers.map((p) => p.researchDomain))
  ).sort();
  const stackedBarData = domains.map((domain) => {
    const counts: Record<string, string | number> = { domain };
    STAGE_ORDER.forEach((stage) => {
      counts[stage] =
        papers.filter(
          (p) => p.researchDomain === domain && p.readingStage === stage
        ).length;
    });
    return counts;
  });

  const fullyRead = papers.filter((p) => p.readingStage === "Fully Read").length;
  const completionRate =
    papers.length > 0 ? ((fullyRead / papers.length) * 100).toFixed(1) : "0";

  const avgCitationsByDomain = domains.map((domain) => {
    const subset = papers.filter((p) => p.researchDomain === domain);
    const total = subset.reduce((s, p) => s + p.citationCount, 0);
    return {
      domain,
      avg: subset.length ? (total / subset.length).toFixed(1) : "0",
    };
  });

  if (loading) {
    return (
      <div className="text-muted-foreground">Loading analytics…</div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-2">Reading Analytics</h2>
        <p className="text-muted-foreground">
          Funnel, scatter, and stacked bar by stage and domain.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">
              Papers by reading stage
            </p>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-1">
              {STAGE_ORDER.map((s) => (
                <li key={s}>
                  {s}:{" "}
                  {papers.filter((p) => p.readingStage === s).length}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">
              Average citations per domain
            </p>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-1">
              {avgCitationsByDomain.map(({ domain, avg }) => (
                <li key={domain}>
                  {domain}: {avg}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">
              Completion rate
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {completionRate}%
            </p>
            <p className="text-xs text-muted-foreground">
              Fully Read / Total ({fullyRead} / {papers.length})
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <p className="text-sm font-medium text-muted-foreground">
              Total papers
            </p>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{papers.length}</p>
          </CardContent>
        </Card>
      </div>

      {/* Funnel */}
      <Card>
        <CardHeader>
          <p className="font-semibold">Papers at each reading stage</p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={320}>
            <FunnelChart>
              <Tooltip />
              <Funnel
                dataKey="value"
                data={funnelData.length ? funnelData : [{ name: "No data", value: 1 }]}
                isAnimationActive
              >
                {funnelData.map((entry, i) => (
                  <Cell key={entry.name} fill={STAGE_COLORS[i % STAGE_COLORS.length]} />
                ))}
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Scatter: Citation Count (x) by Impact Score */}
      <Card>
        <CardHeader>
          <p className="font-semibold">
            Citation count (x-axis) by impact score
          </p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={360}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="citationCount"
                name="Citation Count"
                unit=""
              />
              <YAxis
                type="number"
                dataKey="y"
                name=""
                hide
                domain={[0, 1]}
              />
              <ZAxis range={[100, 400]} />
              <Tooltip
                cursor={{ strokeDasharray: "3 3" }}
                formatter={(_, __, props) => [
                  props.payload?.citationCount ?? props.payload?.x,
                  props.payload?.title ?? "Citation count",
                ]}
              />
              <Legend />
              {scatterByImpact.map((s) => (
                <Scatter
                  key={s.name}
                  name={s.name}
                  data={s.data.map((p, i) => ({
                    ...p,
                    y: 0.5 + (i % 10) * 0.05,
                  }))}
                  fill={s.fill}
                />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Stacked bar: domain × reading stage */}
      <Card>
        <CardHeader>
          <p className="font-semibold">
            Papers by domain and reading stage
          </p>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={360}>
            <BarChart
              data={stackedBarData}
              margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="domain" tick={{ fontSize: 11 }} />
              <YAxis />
              <Tooltip />
              <Legend />
              {STAGE_ORDER.map((stage, i) => (
                <Bar
                  key={stage}
                  dataKey={stage}
                  stackId="a"
                  fill={STAGE_COLORS[i % STAGE_COLORS.length]}
                  name={stage}
                />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}