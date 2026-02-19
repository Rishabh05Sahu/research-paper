"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const domains = [
  "Computer Science",
  "Biology",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Social Sciences",
];

const stages = [
  "Abstract Read",
  "Introduction Done",
  "Methodology Done",
  "Results Analyzed",
  "Fully Read",
  "Notes Completed",
];

const impacts = ["High Impact", "Medium Impact", "Low Impact", "Unknown"];

const dateOptions = [
  { label: "All time", value: "all" },
  { label: "This Week", value: "week" },
  { label: "This Month", value: "month" },
  { label: "Last 3 Months", value: "3months" },
];

type Filters = {
  domain: string[];
  stage: string[];
  impact: string[];
  date: string;
};

export default function FilterPanel({
  filters,
  setFilters,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
}) {
  const toggle = (key: "domain" | "stage" | "impact", value: string) => {
    setFilters((prev) => {
      const arr = prev[key];
      const exists = arr.includes(value);
      return {
        ...prev,
        [key]: exists ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  };

  return (
    <Card>
      <CardHeader>
        <h2 className="font-semibold text-base">Filters</h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium mb-2">Research Domain</p>
          <div className="space-y-2">
            {domains.map((d) => (
              <div key={d} className="flex gap-2 items-center">
                <Checkbox
                  checked={filters.domain.includes(d)}
                  onCheckedChange={() => toggle("domain", d)}
                />
                <label className="text-sm cursor-pointer">{d}</label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Reading Stage</p>
          <div className="space-y-2">
            {stages.map((s) => (
              <div key={s} className="flex gap-2 items-center">
                <Checkbox
                  checked={filters.stage.includes(s)}
                  onCheckedChange={() => toggle("stage", s)}
                />
                <label className="text-sm cursor-pointer">{s}</label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Impact Score</p>
          <div className="space-y-2">
            {impacts.map((i) => (
              <div key={i} className="flex gap-2 items-center">
                <Checkbox
                  checked={filters.impact.includes(i)}
                  onCheckedChange={() => toggle("impact", i)}
                />
                <label className="text-sm cursor-pointer">{i}</label>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-medium mb-2">Date Added</p>
          <div className="space-y-2">
            {dateOptions.map((opt) => (
              <div key={opt.value} className="flex gap-2 items-center">
                <input
                  type="radio"
                  id={`date-${opt.value}`}
                  name="dateFilter"
                  checked={filters.date === opt.value}
                  onChange={() =>
                    setFilters((prev) => ({ ...prev, date: opt.value }))
                  }
                  className="rounded-full border-input"
                />
                <label
                  htmlFor={`date-${opt.value}`}
                  className="text-sm cursor-pointer"
                >
                  {opt.label}
                </label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}