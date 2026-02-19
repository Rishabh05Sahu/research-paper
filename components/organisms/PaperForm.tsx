"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ResearchDomain, ReadingStage, ImpactScore } from "@/types/paper";

const DOMAINS: ResearchDomain[] = [
  "Computer Science",
  "Biology",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Social Sciences",
];

const STAGES: ReadingStage[] = [
  "Abstract Read",
  "Introduction Done",
  "Methodology Done",
  "Results Analyzed",
  "Fully Read",
  "Notes Completed",
];

const IMPACTS: ImpactScore[] = [
  "High Impact",
  "Medium Impact",
  "Low Impact",
  "Unknown",
];

const initialForm = {
  title: "",
  firstAuthor: "",
  researchDomain: "Computer Science" as ResearchDomain,
  readingStage: "Abstract Read" as ReadingStage,
  citationCount: 0,
  impactScore: "Unknown" as ImpactScore,
  dateAdded: new Date().toISOString().split("T")[0],
};

export default function PaperForm() {
  const [form, setForm] = useState(initialForm);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/papers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          dateAdded: new Date(form.dateAdded).toISOString(),
        }),
      });
      if (res.ok) {
        setForm(initialForm);
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto"
    >
      <Card>
        <CardHeader>
          <h2 className="text-xl font-semibold">Add Research Paper</h2>
          <p className="text-sm text-muted-foreground">
            Add a new paper to your reading tracker.
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-2">
              <label className="text-sm font-medium">Paper Title</label>
              <Input
                placeholder="Enter paper title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">First Author Name</label>
              <Input
                placeholder="First author"
                value={form.firstAuthor}
                onChange={(e) =>
                  setForm({ ...form, firstAuthor: e.target.value })
                }
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Research Domain</label>
              <Select
                value={form.researchDomain}
                onValueChange={(v) =>
                  setForm({ ...form, researchDomain: v as ResearchDomain })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {DOMAINS.map((d) => (
                    <SelectItem key={d} value={d}>
                      {d}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Reading Stage</label>
              <Select
                value={form.readingStage}
                onValueChange={(v) =>
                  setForm({ ...form, readingStage: v as ReadingStage })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {STAGES.map((s) => (
                    <SelectItem key={s} value={s}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Citation Count</label>
              <Input
                type="number"
                min={0}
                value={form.citationCount || ""}
                onChange={(e) =>
                  setForm({
                    ...form,
                    citationCount: parseInt(e.target.value, 10) || 0,
                  })
                }
              />
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Impact Score</label>
              <Select
                value={form.impactScore}
                onValueChange={(v) =>
                  setForm({ ...form, impactScore: v as ImpactScore })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {IMPACTS.map((i) => (
                    <SelectItem key={i} value={i}>
                      {i}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <label className="text-sm font-medium">Date Added</label>
              <Input
                type="date"
                value={form.dateAdded}
                onChange={(e) =>
                  setForm({ ...form, dateAdded: e.target.value })
                }
                required
              />
            </div>

            {success && (
              <p className="text-sm text-green-600 font-medium">Paper added successfully.</p>
            )}

            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Adding…" : "Add Paper"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  );
}