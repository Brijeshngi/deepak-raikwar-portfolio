import React from "react";
import { Box, Typography, Stack, Chip } from "@mui/material";
import SectionCard from "./SectionCard";

const rows = [
  {
    title: "Assistant Professor, Chemical Engineering",
    org: "2022 — Present · Institute of Sustainable Processes",
    desc: "Leading a group on catalytic biorefinery and sustainable fuels.",
    tags: ["Catalysis", "Mentorship"],
  },
  {
    title: "Postdoctoral Researcher",
    org: "2020 — 2022 · Green Energy Lab",
    desc: "Developed metal–acid bifunctional systems for jet-fuel range alkanes.",
    tags: ["SAF", "Process Design"],
  },
];

export default function ExperienceSection() {
  return (
    <Box id="experience" sx={{ mt: 5 }}>
      <Typography variant="h5" fontWeight={800} mb={2}>
        Academic Appointments
      </Typography>

      <Stack spacing={2.5}>
        {rows.map((r, i) => (
          <SectionCard key={i} sx={{ position: "relative", pl: 5 }}>
            <Typography fontWeight={700}>{r.title}</Typography>
            <Typography variant="body2" color="text.secondary">
              {r.org}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              {r.desc}
            </Typography>
            <Stack
              direction="row"
              spacing={1}
              sx={{ mt: 1.2 }}
              flexWrap="wrap"
              useFlexGap
            >
              {r.tags.map((t) => (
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
