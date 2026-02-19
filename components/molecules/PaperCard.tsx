"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Paper } from "@/types/paper";

export default function PaperCard({ paper }: { paper: Paper }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="h-full shadow-sm hover:shadow-md transition-shadow">
        <CardContent className="p-4 space-y-3">
          <h3 className="font-semibold text-lg leading-tight line-clamp-2">
            {paper.title}
          </h3>
          <p className="text-sm text-muted-foreground">{paper.firstAuthor}</p>

          <div className="flex flex-wrap gap-1.5">
            <Badge variant="secondary">{paper.researchDomain}</Badge>
            <Badge variant="outline">{paper.readingStage}</Badge>
            <Badge>{paper.impactScore}</Badge>
          </div>

          <p className="text-sm">Citations: {paper.citationCount}</p>
          <p className="text-xs text-muted-foreground">
            Added {new Date(paper.dateAdded).toLocaleDateString()}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}