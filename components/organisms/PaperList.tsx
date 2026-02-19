"use client";

import { useEffect, useState } from "react";
import PaperCard from "../molecules/PaperCard";
import FilterPanel from "../molecules/FilterPanel";
import { Paper } from "@/types/paper";

function filterByDate(papers: Paper[], dateFilter: string): Paper[] {
  if (dateFilter === "all") return papers;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  return papers.filter((p) => {
    const d = new Date(p.dateAdded);
    if (dateFilter === "week") {
      const weekStart = new Date(today);
      weekStart.setDate(today.getDate() - today.getDay());
      return d >= weekStart && d <= now;
    }
    if (dateFilter === "month") {
      return (
        d.getFullYear() === today.getFullYear() &&
        d.getMonth() === today.getMonth()
      );
    }
    if (dateFilter === "3months") {
      const threeMonthsAgo = new Date(today);
      threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);
      return d >= threeMonthsAgo;
    }
    return true;
  });
}

export default function PaperList() {
  const [papers, setPapers] = useState<Paper[]>([]);
  const [filtered, setFiltered] = useState<Paper[]>([]);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    domain: [] as string[],
    stage: [] as string[],
    impact: [] as string[],
    date: "all",
  });

  useEffect(() => {
    fetch("/api/papers")
      .then((res) => res.json())
      .then((data) => {
        setPapers(data);
        setFiltered(data);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    let data = filterByDate(papers, filters.date);

    if (filters.domain.length)
      data = data.filter((p) => filters.domain.includes(p.researchDomain));
    if (filters.stage.length)
      data = data.filter((p) => filters.stage.includes(p.readingStage));
    if (filters.impact.length)
      data = data.filter((p) => filters.impact.includes(p.impactScore));

    setFiltered(data);
  }, [filters, papers]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <FilterPanel filters={filters} setFilters={setFilters} />

      <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {loading && (
          <p className="col-span-full text-muted-foreground">Loading…</p>
        )}
        {!loading && filtered.length === 0 && (
          <p className="col-span-full text-muted-foreground">
            No papers match your filters.
          </p>
        )}
        {filtered.map((p) => (
          <PaperCard key={p._id} paper={p} />
        ))}
      </div>
    </div>
  );
}