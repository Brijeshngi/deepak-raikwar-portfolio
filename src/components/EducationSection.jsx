import React from "react";
import { Box, Typography, Stack, Chip } from "@mui/material";
import SectionCard from "./SectionCard";

const edu = [
  {
    degree: "Ph.D., Chemical Engineering",
    meta: "2016 — 2020 · National Institute of Technology",
    thesis: "Catalytic valorization of biomass-derived oxygenates.",
    tags: ["Catalysis", "Kinetics"],
  },
  {
    degree: "B.Tech., Chemical Engineering",
    meta: "2012 — 2016 · State University",
    thesis: "Process systems and reaction engineering.",
    tags: ["Process Control"],
  },
];

export default function EducationSection() {
  return (
    <Box id="education" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Education
      </Typography>

      <Stack spacing={2.5}>
        {edu.map((e, i) => (
          <SectionCard key={i}>
            <Typography fontWeight={700}>{e.degree}</Typography>
            <Typography variant="body2" color="text.secondary">
              {e.meta}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              {e.thesis}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 1.2 }}>
              {e.tags.map((t) => (
                <Chip
                  key={t}
                  label={t}
                  size="small"
                  sx={{ bgcolor: "#EAF3FF" }}
                />
              ))}
            </Stack>
          </SectionCard>
        ))}
      </Stack>
    </Box>
  );
}
